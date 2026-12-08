import {Frame,Section} from "./Frame"; import type {NativeRouteProps} from "./registry";import Recorder from "./Recorder";
export default function Home({content}:NativeRouteProps){return <Frame content={content}><Recorder/>{content.sections.map(s=><Section key={s.id} s={s}/>)}</Frame>}
