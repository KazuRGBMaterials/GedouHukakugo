namespace GedouCore {
 export class AssetCatalog<A> {
  constructor(private readonly port:AssetPort<A>){}
  scene(request:SceneRequest){return this.port.scene(request)}
  picture(id:string){return this.port.picture(id)}
  character(name:string,expression:string,kind:string,context?:unknown){return this.port.character(name,expression,kind,context)}
  portrait(name:string,expression:string){return this.port.portrait(name,expression)}
  standing(name:string,expression:string){return this.port.standing(name,expression)}
  fieldFrame(name:string,direction:number){return this.port.fieldFrame(name,direction)}
 }
 export class SceneSystem<F,B extends object,A> {
  constructor(readonly kind:SceneKind,private readonly assets:AssetCatalog<A>,private readonly host:SceneHost<F,B>){}
  open(request:SceneRequest,frame:F,bridge:B){if(request.kind!==this.kind)throw Error('Scene kind mismatch');this.host.mount(frame,bridge,this.assets.scene(request))}
 }
 export class MusicSystem {
  constructor(private readonly audio:AudioPort){}
  select(media:MediaSelection,enabled:boolean){this.audio.update(media.cue,enabled,media.volume)}
  retry(){this.audio.retry()}
  pause(){this.audio.pause()}
 }
 export class DialogueSystem<A> {
  constructor(readonly assets:AssetCatalog<A>){}
  picture(id:string){return this.assets.picture(id)}
  character(name:string,expression:string,kind:string,context?:unknown){return this.assets.character(name,expression,kind,context)}
 }
 export class SaveSystem<S> {
  constructor(private readonly storage:StoragePort,private readonly migrate:(value:unknown)=>unknown,private readonly validate:(value:unknown)=>value is S){}
  read(keys:readonly string[]):S|undefined {for(const key of keys){try{const value=this.migrate(JSON.parse(this.storage.getItem(key)??'null'));if(this.validate(value))return value}catch{/* Try older version. */}}return undefined}
  write(key:string,state:S){this.storage.setItem(key,JSON.stringify(state))}
 }
}
