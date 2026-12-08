import {Frame,Section} from "./Frame"; import type {NativeRouteProps} from "./registry";
export default function Guide({content}:NativeRouteProps){return <Frame content={content}><a href="/">Open the recording studio →</a>{content.sections.map(s=><Section key={s.id} s={s}/>)}</Frame>}
