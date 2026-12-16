namespace GedouCore {
 export class GameDirector<F,B extends object,S,A> {
  private active:B|null=null;
  constructor(private readonly host:SceneHost<F,B>,readonly field:SceneSystem<F,B,A>,readonly battle:SceneSystem<F,B,A>,readonly dialogue:DialogueSystem<A>,readonly music:MusicSystem,readonly saves:SaveSystem<S>,readonly assets:AssetCatalog<A>){}
  open(request:SceneRequest,frame:F,bridge:B){if(this.active)this.close();this.active=bridge;try{(request.kind==='field'?this.field:this.battle).open(request,frame,bridge)}catch(error){this.close();throw error}}
  isCurrent(bridge:B){return this.active===bridge}
  close(){this.active=null;this.host.unmount()}
 }
 // Composition root: replace adapters without changing orchestration or systems.
 export function createGame<F,B extends object,S,A>(deps:Dependencies<F,B,S,A>){
  const assets=new AssetCatalog(deps.assets);
  return new GameDirector(deps.host,new SceneSystem('field',assets,deps.host),new SceneSystem('battle',assets,deps.host),new DialogueSystem(assets),new MusicSystem(deps.audio),new SaveSystem(deps.storage,deps.migrate,deps.validate),assets);
 }
}
