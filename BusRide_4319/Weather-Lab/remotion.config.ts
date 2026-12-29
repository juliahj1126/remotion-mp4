import {Config} from '@remotion/cli/config';

Config.setEntryPoint('index.jsx');

// three.js(WebGL) 장면을 렌더하려면 필요합니다.
Config.setChromiumOpenGlRenderer('angle');
