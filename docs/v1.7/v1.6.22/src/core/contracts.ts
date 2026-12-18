namespace GedouCore {
 export type SceneKind='field'|'battle';
 export interface SceneRequest {kind:SceneKind; chapter:number; event:readonly string[]; revisit?:boolean}
 export interface MediaSelection {cue:string|null; volume:number}
 export interface SceneHost<F,B extends object> { mount(frame:F,bridge:B,url:string):void; unmount():void }
 export interface AudioPort {update(cue:string|null,enabled:boolean,volume:number):void; retry():void; pause():void}
 export interface StoragePort {getItem(key:string):string|null; setItem(key:string,value:string):void}
 export interface AssetPort<A> { scene(request:SceneRequest):string; picture(id:string):string|null; character(name:string,expression:string,kind:string,context?:unknown):A; portrait(name:string,expression:string):string; standing(name:string,expression:string):string; fieldFrame(name:string,direction:number):string }
 export interface Dependencies<F,B extends object,S,A> {host:SceneHost<F,B>; assets:AssetPort<A>; audio:AudioPort; storage:StoragePort; migrate(value:unknown):unknown; validate(value:unknown):value is S}
}
