[CmdletBinding()]
param(
    [string]$RepoPath,
    [ValidatePattern('^[0-9a-fA-F]{40}$')][string]$InstallCommit,
    [ValidateRange(1024,65535)][int]$Port = 8765,
    [switch]$Game,
    [switch]$NoBrowser,
    [switch]$ProjectFolder
)
Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'
$base = Join-Path $env:LOCALAPPDATA 'GedouHukakugo-AuthorLab'
$setting = Join-Path $base 'selected-docs.txt'
$versions = Join-Path $base 'versions'
$entryFolder = 'v1.7/v1.6.54'
$scriptVersion = '1.0.0'
$recommendedCommit = '' # Distribution builder may pin the verified author editor release here.

if (-not ('GedouAuthorLab.LocalServer' -as [type])) {
Add-Type -Language CSharp -TypeDefinition @'
using System;
using System.IO;
using System.Net;
using System.Net.Sockets;
using System.Globalization;
using System.Text;
using System.Text.RegularExpressions;
using System.Collections.Generic;
using System.Threading;

namespace GedouAuthorLab {
public static class LocalServer {
    static readonly Dictionary<string,string> Types = new Dictionary<string,string>(StringComparer.OrdinalIgnoreCase) {
        { ".html","text/html; charset=utf-8" }, { ".htm","text/html; charset=utf-8" },
        { ".css","text/css; charset=utf-8" }, { ".js","application/javascript; charset=utf-8" },
        { ".mjs","application/javascript; charset=utf-8" }, { ".json","application/json; charset=utf-8" },
        { ".txt","text/plain; charset=utf-8" }, { ".md","text/plain; charset=utf-8" },
        { ".b64","text/plain; charset=utf-8" }, { ".csv","text/csv; charset=utf-8" },
        { ".webp","image/webp" }, { ".avif","image/avif" }, { ".jpg","image/jpeg" },
        { ".jpeg","image/jpeg" }, { ".png","image/png" }, { ".gif","image/gif" },
        { ".svg","image/svg+xml" }, { ".ico","image/x-icon" },
        { ".wav","audio/wav" }, { ".mp3","audio/mpeg" }, { ".ogg","audio/ogg" },
        { ".m4a","audio/mp4" }, { ".mp4","video/mp4" }, { ".webm","video/webm" },
        { ".opus","audio/ogg" }, { ".mid","audio/midi" }, { ".woff","font/woff" },
        { ".woff2","font/woff2" }, { ".ttf","font/ttf" }, { ".wasm","application/wasm" },
        { ".zip","application/zip" }
    };
    static readonly Encoding Utf8 = new UTF8Encoding(false);
    static readonly SemaphoreSlim Slots = new SemaphoreSlim(16);
    static readonly Regex BadDevice = new Regex(
       @"^(?:CON|PRN|AUX|NUL|COM[0-9¹²³]|LPT[0-9¹²³])(?:\.|$)",RegexOptions.IgnoreCase|RegexOptions.CultureInvariant);

    public static bool SafeSegment(string s) {
        return s.Length > 0 && s[0] != '.' && !s.EndsWith(".",StringComparison.Ordinal) &&
          !s.EndsWith(" ",StringComparison.Ordinal) && s.IndexOfAny(Path.GetInvalidFileNameChars()) < 0 &&
          s.IndexOfAny(new char[]{':','\\','/'}) < 0 && !BadDevice.IsMatch(s);
    }

    static bool PlainPath(string path) {
        if (!File.Exists(path) && !Directory.Exists(path)) return false;
        return (File.GetAttributes(path) & FileAttributes.ReparsePoint) == 0;
    }

    static bool PlainRoot(string root) {
        for (DirectoryInfo p = new DirectoryInfo(root); p != null; p = p.Parent) {
            if (!PlainPath(p.FullName)) return false;
        }
        return true;
    }

    static string ReadLine(Stream stream, ref int budget) {
        var sb = new StringBuilder();
        while (budget-- > 0) {
            int b = stream.ReadByte();
            if (b < 0) return null;
            if (b == 10) return sb.ToString().TrimEnd('\r');
            if (b < 32 && b != 9 && b != 13) return null;
            sb.Append((char)b);
        }
        return null;
    }

    static void Header(Stream stream, string status, string type, long size, string extra) {
        string h = "HTTP/1.1 "+status+"\r\nContent-Type: "+type+
          "\r\nContent-Length: "+size.ToString(CultureInfo.InvariantCulture)+
          "\r\nConnection: close\r\nCache-Control: no-cache\r\nX-Content-Type-Options: nosniff\r\n"+
          "Referrer-Policy: no-referrer\r\n"+extra+"\r\n";
        var b = Encoding.ASCII.GetBytes(h); stream.Write(b,0,b.Length);
    }

    static void Fail(Stream stream, bool head, string status, string extra = "") {
        byte[] body = Utf8.GetBytes(status+"\n");
        Header(stream,status,"text/plain; charset=utf-8",body.Length,extra);
        if (!head) stream.Write(body,0,body.Length);
    }

    static string SafePath(string root, string requestTarget) {
        int q = requestTarget.IndexOf('?');
        string raw = q < 0 ? requestTarget : requestTarget.Substring(0,q);
        if (!raw.StartsWith("/",StringComparison.Ordinal) || raw.StartsWith("//",StringComparison.Ordinal)) return null;
        if (Regex.IsMatch(raw,"%(?![0-9a-fA-F]{2})")) return null;
        string rel = Uri.UnescapeDataString(raw.Substring(1));
        string path = root;
        if (rel.Length > 0) {
            var parts = rel.TrimEnd('/').Split('/');
            foreach (string s in parts) {
                if (!SafeSegment(s)) return null;
                path = Path.Combine(path,s);
                if (!PlainPath(path)) return null;
            }
        }
        if (Directory.Exists(path)) path = Path.Combine(path,"index.html");
        return File.Exists(path) && PlainPath(path) ? path : null;
    }

    static void Supply(TcpClient client, string root, string validHost) {
        using (client) {
            client.ReceiveTimeout = 5000;
            client.SendTimeout = 15000;
            using (NetworkStream body = client.GetStream())
            using (var r = new BufferedStream(body, 4096)) {
                int budget = 32768;
                string line = ReadLine(r,ref budget);
                if (line == null) return;
                string[] req = line.Split(' ');
                bool head = req.Length > 0 && req[0] == "HEAD";
                if (req.Length != 3 || (req[2] != "HTTP/1.1" && req[2] != "HTTP/1.0")) {
                    Fail(body,head,"400 Bad Request"); return;
                }
                if (!head && req[0] != "GET") {
                    Fail(body,head,"405 Method Not Allowed","Allow: GET, HEAD\r\n"); return;
                }
                string host=null, range=null;
                while (true) {
                    line = ReadLine(r,ref budget);
                    if (line == null) { Fail(body,head,"400 Bad Request"); return; }
                    if (line.Length == 0) break;
                    int sep = line.IndexOf(':');
                    if (sep <= 0) { Fail(body,head,"400 Bad Request"); return; }
                    string val = line.Substring(sep+1).Trim();
                    string name = line.Substring(0,sep);
                    if (name.Equals("host",StringComparison.OrdinalIgnoreCase)) {
                        if (host != null) { Fail(body,head,"400 Bad Request"); return; }
                        host = val;
                    } else if (name.Equals("range",StringComparison.OrdinalIgnoreCase)) {
                        if (range != null) { Fail(body,head,"400 Bad Request"); return; }
                        range = val;
                    }
                }
                if (!String.Equals(validHost,host,StringComparison.Ordinal)) {
                    Fail(body,head,"400 Bad Request"); return;
                }
                string file = SafePath(root,req[1]);
                string type;
                if (file == null || !Types.TryGetValue(Path.GetExtension(file),out type)) {
                    Fail(body,head,"404 Not Found"); return;
                }
                using (var input = new FileStream(file,FileMode.Open,FileAccess.Read,FileShare.ReadWrite|FileShare.Delete)) {
                    long total=input.Length, start=0, end=total-1;
                    string length=total.ToString(CultureInfo.InvariantCulture);
                    string extra="Accept-Ranges: bytes\r\n";
                    if (range != null) {
                        Match m=Regex.Match(range,@"^bytes=(\d{0,19})-(\d{0,19})$",RegexOptions.CultureInvariant);
                        long a, b;
                        bool valid=m.Success && total>0;
                        if (valid) {
                            string first=m.Groups[1].Value,last=m.Groups[2].Value;
                            if (first.Length==0) {
                                valid=Int64.TryParse(last,NumberStyles.None,CultureInfo.InvariantCulture,out b) && b>0;
                                if (valid) start=Math.Max(0,total-b);
                            } else {
                                valid=Int64.TryParse(first,NumberStyles.None,CultureInfo.InvariantCulture,out a) && a<total;
                                if (valid) start=a;
                                if (valid && last.Length>0) {
                                    valid=Int64.TryParse(last,NumberStyles.None,CultureInfo.InvariantCulture,out b) && b>=start;
                                    if (valid) end=Math.Min(end,b);
                                }
                            }
                        }
                        if (!valid) { Fail(body,head,"416 Range Not Satisfiable","Content-Range: bytes */"+length+"\r\n"); return; }
                        extra+="Content-Range: bytes "+start.ToString(CultureInfo.InvariantCulture)+"-"+
                          end.ToString(CultureInfo.InvariantCulture)+"/"+length+"\r\n";
                    }
                    long remaining=end-start+1;
                    Header(body,range==null ? "200 OK" : "206 Partial Content",type,remaining,extra);
                    if (head) return;
                    if (start>0) input.Seek(start,SeekOrigin.Begin);
                    byte[] buf=new byte[65536];
                    while (remaining>0) {
                        int got=input.Read(buf,0,(int)Math.Min(buf.Length,remaining));
                        if (got<=0) break;
                        body.Write(buf,0,got); remaining-=got;
                    }
                }
            }
        }
    }

    public static void Run(string root, int port, string entryUrl, bool open) {
        root=Path.GetFullPath(root);
        if (!PlainRoot(root)) throw new IOException("The docs directory must be a real local directory, not a symlink/junction.");
        var listener=new TcpListener(IPAddress.Loopback,port);
        listener.Server.ExclusiveAddressUse=true;
        listener.Start(32);
        try {
            string host="127.0.0.1:"+port.ToString(CultureInfo.InvariantCulture);
            Console.WriteLine("http://"+host+entryUrl);
            if(open) {
                try {
                    System.Diagnostics.Process.Start(new System.Diagnostics.ProcessStartInfo("http://"+host+entryUrl){UseShellExecute=true});
                } catch (Exception) { Console.WriteLine("Open the URL above in your browser."); }
            }
            while (true) {
                TcpClient client=listener.AcceptTcpClient();
                if (!Slots.Wait(0)){client.Close();continue;}
                ThreadPool.QueueUserWorkItem(delegate {
                    try{Supply(client,root,host);}
                    catch(IOException){}
                    catch(SocketException){}
                    catch(UnauthorizedAccessException){}
                    catch(ArgumentException){}
                    finally{Slots.Release();}
                });
            }
        } finally { listener.Stop(); }
    }
}}
'@
}

function Resolve-Docs([string]$path) {
    if ([string]::IsNullOrWhiteSpace($path)) { return $null }
    $path = $path.Trim().Trim('"').Trim("'")
    if (-not (Test-Path -LiteralPath $path -PathType Container)) { return $null }
    $path = (Get-Item -LiteralPath $path).FullName
    foreach ($candidate in @($path, (Join-Path $path 'docs'), (Join-Path $path 'site'))) {
        if (Test-Path -LiteralPath (Join-Path $candidate "$entryFolder/autofit.html") -PathType Leaf) {
            return $candidate
        }
    }
    return $null
}

function Set-Choice([string]$docs) {
    # This setting is only a pointer to a selected copy; no project data is stored here.
    [IO.File]::WriteAllText($setting, $docs, [Text.UTF8Encoding]::new($false))
}

function Install-Pinned([string]$commit) {
    $commit = $commit.ToLowerInvariant()
    $target = Join-Path $versions $commit
    $path = Resolve-Docs $target
    if ($path -and (Test-Path -LiteralPath (Join-Path $path "$entryFolder/author.html"))) { return $path }
    if (Test-Path -LiteralPath $target) { throw "同じ版のフォルダーが不完全です。手作業で確認してください: $target" }
    $work = Join-Path $versions ('incoming-' + [guid]::NewGuid().ToString('N'))
    $archive = Join-Path $work 'code.zip'
    $stage = Join-Path $work 'chosen'
    $docs = Join-Path $stage 'docs'
    $null = New-Item -ItemType Directory -Path $docs
    try {
        if ([Net.ServicePointManager]::SecurityProtocol -band [Net.SecurityProtocolType]::Tls12) {}
        else { [Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12 }
        $zipUrl = 'https://codeload.github.com/KazuRGBMaterials/GedouHukakugo/zip/' + $commit
        Write-Host '初回だけインターネットでデータを取得します。容量が大きいため、しばらくお待ちください。'
        $client = [Net.WebClient]::new()
        try { $client.DownloadFile($zipUrl, $archive) } finally { $client.Dispose() }
        Add-Type -AssemblyName System.IO.Compression.FileSystem
        $zip = [IO.Compression.ZipFile]::OpenRead($archive)
        try {
            $prefix = ('GedouHukakugo-{0}/docs/' -f $commit)
            $count = 0
            foreach ($item in $zip.Entries) {
                if (-not $item.FullName.StartsWith($prefix, [StringComparison]::Ordinal)) { continue }
                if ($item.FullName.EndsWith('/')) { continue }
                $relative = $item.FullName.Substring($prefix.Length)
                $parts = $relative.Split('/')
                $skip = $false
                foreach ($s in $parts) {
                    if ($s.StartsWith('.')) { $skip = $true; break }
                    if (-not [GedouAuthorLab.LocalServer]::SafeSegment($s)) { throw 'アーカイブに安全でない名前があります。展開を停止しました。' }
                }
                if ($skip) { continue }
                $path = Join-Path $docs ($parts -join [IO.Path]::DirectorySeparatorChar)
                $null = [IO.Directory]::CreateDirectory([IO.Path]::GetDirectoryName($path))
                [IO.Compression.ZipFileExtensions]::ExtractToFile($item, $path, $false)
                $count++
            }
        } finally { $zip.Dispose() }
        if ($count -eq 0 -or -not (Resolve-Docs $stage) -or
            -not (Test-Path -LiteralPath (Join-Path $docs "$entryFolder/author.html") -PathType Leaf)) {
            throw '指定の版に編集画面が見つかりません。編集画面が含まれる40桁のコミットIDを使ってください。'
        }
        [IO.Directory]::Move($stage, $target)
        $path = Resolve-Docs $target
        Write-Host "インストール完了: $path"
        return $path
    } finally { Remove-Item -LiteralPath $work -Recurse -Force -ErrorAction SilentlyContinue }
}

$null = New-Item -ItemType Directory -Force -Path $base, $versions
if ($InstallCommit -and $RepoPath) { throw '手元の版か新規ダウンロードのどちらか一方を指定してください。' }
if ($InstallCommit) {
    $docs = Install-Pinned $InstallCommit
    Set-Choice $docs
} elseif ($RepoPath) {
    $docs = Resolve-Docs $RepoPath
    if (-not $docs) { throw 'ゲームの docs フォルダーが見つかりません。' }
    Set-Choice $docs
} else {
    $docs = $null
    if (Test-Path -LiteralPath $setting -PathType Leaf) { $docs = Resolve-Docs ([IO.File]::ReadAllText($setting)) }
    if (-not $docs) { $docs = Resolve-Docs $PSScriptRoot }
    if (-not $docs) { $docs = Resolve-Docs (Split-Path -Parent $PSScriptRoot) }
    if (-not $docs) {
        $ans = Read-Host '展開済みゲームのフォルダーを入力するか、初回ダウンロードは D を入力'
        if ($ans -match '^\s*[dD]\s*$') {
            if ($recommendedCommit -match '^[0-9a-f]{40}$') {
                $commit = Read-Host "40桁のコミットID（空欄なら同梱指定版 $recommendedCommit）"
                if ([string]::IsNullOrWhiteSpace($commit)) { $commit = $recommendedCommit }
            } else {
                $commit = Read-Host '編集画面を含む版の40桁のコミットID'
            }
            $commit = $commit.Trim()
            if ($commit -notmatch '^[0-9a-fA-F]{40}$') { throw 'コミットIDは40桁の英数字（0〜9、a〜f）です。' }
            $docs = Install-Pinned $commit
        } else { $docs = Resolve-Docs $ans }
        if (-not $docs) { throw 'フォルダーの中にゲーム本体が見つかりません。' }
        Set-Choice $docs
    }
}
if ($ProjectFolder) {
    $destination = Join-Path $docs $entryFolder
    Write-Host $destination
    if (-not $NoBrowser) { Invoke-Item -LiteralPath $destination }
    return
}
$entry = 'author.html'
if ($Game) { $entry = 'autofit.html' }
elseif (-not (Test-Path -LiteralPath (Join-Path $docs "$entryFolder/author.html") -PathType Leaf)) {
    throw 'この版に author.html がありません。編集画面つきの版を指定してください。旧版を遊ぶだけなら -Game を指定できます。'
}
Write-Host "外道不覚悟 ローカル版 $scriptVersion"
Write-Host 'このウィンドウを閉じると終了します。他のPC・スマートフォンからは接続できません。'
[GedouAuthorLab.LocalServer]::Run($docs, $Port, "/$entryFolder/$entry", -not $NoBrowser)
