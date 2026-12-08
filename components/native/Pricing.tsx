import {Frame,Section} from "./Frame"; import type {NativeRouteProps} from "./registry";
export default function Pricing({content}:NativeRouteProps){return <Frame content={content}><p>Practice is free today. Paid plans are not available to buy.</p><a href="/">Practice a line free →</a>{content.sections.map(s=><Section key={s.id} s={s}/>)}</Frame>}
