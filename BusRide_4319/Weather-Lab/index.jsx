import {BasicCaptions} from './basic-captions.element';
import {Audio} from '@remotion/media';
import React from 'react';
import {
 AbsoluteFill,
 Composition,
 registerRoot,
 staticFile,
 useCurrentFrame,
 Sequence,
 Interactive,
} from 'remotion';
import {Live} from './Live';
import {MapStory} from './MapStory';
import {MapOverview} from './MapOverview';
import {BusRide, BUS_FRAMES} from './BusRide';
import {Snowman} from './Snowman';
import {WeekTable} from './WeekTable';
import {WordHighlightCaptions} from './word-highlight-captions.element';
import {MirroredAudioSpectrum} from './mirrored-spectrum.element';
import {CircleMarker} from './circle-marker.element';
// 자막: [단어, 시작ms, 끝ms, 여기서 줄 바꿈]. 시간은 음성 파일 기준이고, 음성은 29프레임부터 재생됩니다.
const narrationStart=29;
const captions=[
 ['신림동에',380,1000],[' 눈이',1000,1280],[' 내려요.',1280,2420,true],
 [' 외출',2780,3300],[' 전,',3300,3760,true],
 [' 미끄러운',3760,4320],[' 길을',4320,4680],[' 조심하세요.',4680,6048],
].map(([text,from,to,pageBreakAfter=false])=>{
 const offset=narrationStart/30*1000;
 return {text,startMs:from+offset,endMs:to+offset,timestampMs:(from+to)/2+offset,confidence:null,pageBreakAfter};
});
function IceTitle(){
 return <div>빙판길 <CircleMarker>주의</CircleMarker></div>
}
function Forecast({answer=false,hideNoteFrom=Infinity}){
 const f=useCurrentFrame(), t=f/30;
 return <AbsoluteFill
  style={{
   background: 'linear-gradient(#122859,#487bc1 61%,#cde6ff)',
   color: 'white',
   fontFamily: 'Malgun Gothic, Apple SD Gothic Neo, sans-serif',
   textAlign: 'center'
  }}
 >
 <div style={{marginTop:100,fontSize:27,letterSpacing:4,color:'#bbdbff'}}>서울  /  신림동</div>
 <div style={{marginTop:20,height:104,fontSize:76,lineHeight:'104px',fontWeight:900,letterSpacing:-4}}>
  {t<3.55?'오늘은 눈':answer?<Sequence from={107} layout="none" name="강조 원"><IceTitle /></Sequence>:'빙판길 주의'}
 </div>
 <div style={{fontSize:28,color:'#d2edff',marginTop:16}}>{t<3.55?'하얗게 물드는 거리':'천천히 걸어가세요'}</div>
 <svg viewBox="0 0 720 1280" style={{position:'absolute',inset:0}}>
 <circle cx="518" cy="460" r="84" fill="#fff1bd"/>
 <path d="M0 650L165 490L390 710L530 596L720 742V1280H0Z" fill="#628dc9"/>
 <path d="M0 747Q250 600 720 800V1280H0" fill="#e4f1ff"/>
 {Array.from({length:16},(_,i)=><g transform={'translate('+((i*171)%750)+' '+(665+i*14)+') scale('+(0.48+i*.036)+')'} key={i}>
 <path d="M-6 0V-60H6V0" fill="#1a3560"/><path d="M0-180L-69-32H69Z" fill="#183c65"/><path d="M0-186L-42-98L-6-117L20-98L43-98Z" fill="white"/></g>)}
 <path d="M0 880Q300 790 720 920V1280H0" fill="#f8fbff"/>
 {Array.from({length:125},(_,i)=><circle key={i} cx={(i*173)%720+Math.sin(i+f/36)*16} cy={(i*251+f*(1+i%4))%940} r={1+i%5} fill="white" opacity=".76"/>)}</svg>
 {answer&&<Sequence name="눈사람" layout="none"><Snowman/></Sequence>}
 <div style={{position:'absolute',bottom:78,width:'100%',fontSize:22,color:'#395789'}}>{f<hideNoteFrom&&'날씨 릴스 실습용 가상 예보'}</div>
 <Sequence from={narrationStart} name="내레이션"><Audio src={staticFile('voice.mp3')}/></Sequence>
 {answer&&<Sequence from={narrationStart} name="파형" layout="none">
  <MirroredAudioSpectrum src={staticFile('voice.mp3')} barColor="#2f6fd0" numberOfBars={41} sensitivity={1.6}
   style={{position:'absolute',left:140,top:880,width:440,height:80,gap:5}}/>
 </Sequence>}
 {answer&&<WordHighlightCaptions captions={captions} combineTokensWithinMilliseconds={6000} width={660}
  style={{position:'absolute',left:30,top:990,height:100}}/>}
 </AbsoluteFill>
}
// 조감 지도 → 걷기·버스 → Answer 영상 순서로 12프레임씩 겹치며 이어붙입니다.
const MAP_FRAMES=150, TRIP_FRAMES=300, FADE=12, TABLE_FRAMES=150;
const TRIP_FROM=MAP_FRAMES-FADE, WEATHER_FROM=TRIP_FROM+TRIP_FRAMES-FADE;
// 날씨 영상(240프레임)이 끝나는 지점부터 주간 표를 보여줍니다.
const TABLE_FROM=WEATHER_FROM+240;
function FadeIn({children}){
 const f=useCurrentFrame();
 return <AbsoluteFill style={{opacity:Math.min(1,f/FADE)}}>{children}</AbsoluteFill>
}
function Journey(){
 return <AbsoluteFill>
  <Sequence durationInFrames={MAP_FRAMES} name="3D 지도"><MapOverview speed={2}/></Sequence>
  <Sequence from={TRIP_FROM} durationInFrames={TRIP_FRAMES} premountFor={90} name="걷기·버스"><FadeIn><MapStory speed={1.5}/></FadeIn></Sequence>
  <Sequence from={WEATHER_FROM} name="날씨 영상"><FadeIn><Forecast answer hideNoteFrom={240}/></FadeIn></Sequence>
  <Sequence from={TABLE_FROM} name="주간 날씨 표"><WeekTable/></Sequence>
 </AbsoluteFill>
}
const Root=()=><>{['Practice','Answer'].map(id=><Composition key={id} id={id} component={Forecast} defaultProps={{answer:id==='Answer'}} durationInFrames={240} fps={30} width={720} height={1280}/>)}<Composition id="Live" component={Live} durationInFrames={240} fps={30} width={720} height={1280}/>
 <Composition id="Journey" component={Journey} durationInFrames={TABLE_FROM+TABLE_FRAMES} fps={30} width={720} height={1280}/>
 <Composition id="MapStory" component={MapStory} durationInFrames={450} fps={30} width={720} height={1280}/>
 <Composition id="BusRide" component={BusRide} durationInFrames={BUS_FRAMES} fps={30} width={1920} height={1080}/>
 <Composition
  id="CaptionedAudio"
  component={CaptionedAudio}
  durationInFrames={182}
  fps={30}
  width={720}
  height={1280}
 />
</>;
registerRoot(Root);

const CaptionedAudioInner = () => {
 return (
  <>
   <Audio src={staticFile('voice.mp3')} />
   <BasicCaptions
    captions={[
     {
      text: '신림동에',
      startMs: 380,
      endMs: 1000,
      timestampMs: 690,
      confidence: null,
     },
     {
      text: ' 눈이',
      startMs: 1000,
      endMs: 1280,
      timestampMs: 1140,
      confidence: null,
     },
     {
      text: ' 내려요.',
      startMs: 1280,
      endMs: 2420,
      timestampMs: 1850,
      confidence: null,
     },
     {
      text: ' 외출전',
      startMs: 2780,
      endMs: 3760,
      timestampMs: 3270,
      confidence: null,
      pageBreakAfter: true,
     },
     {
      text: ' 미끄러운',
      startMs: 3760,
      endMs: 4320,
      timestampMs: 4040,
      confidence: null,
     },
     {
      text: ' 길을',
      startMs: 4320,
      endMs: 4680,
      timestampMs: 4500,
      confidence: null,
     },
     {
      text: ' 조심하세요.',
      startMs: 4680,
      endMs: 6048,
      timestampMs: 5364,
      confidence: null,
     },
    ]}
    style={{
     scale: 0.611,
     translate: '-175px -33.6px'
    }}
   />
  </>
 );
};

export const CaptionedAudio = Interactive.create({
 Component: CaptionedAudioInner,
 layout: 'absolute-fill',
});
