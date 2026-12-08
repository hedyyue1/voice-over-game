import {Frame,Section} from "./Frame"; import type {NativeRouteProps} from "./registry";
export default function Privacy({content}:NativeRouteProps){return <Frame content={content}><nav aria-label="Privacy topics">{content.sections.map(s=><a key={s.id} href={"#"+s.id}>{s.title} </a>)}</nav>{content.sections.map(s=><Section key={s.id} s={s}/>)}</Frame>}
