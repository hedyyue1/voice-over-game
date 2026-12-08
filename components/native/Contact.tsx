import {Frame,Section} from "./Frame"; import type {NativeRouteProps} from "./registry";import Inbox from "./Inbox";
export default function Contact({content}:NativeRouteProps){return <Frame content={content}><Inbox/>{content.sections.map(s=><Section key={s.id} s={s}/>)}</Frame>}
