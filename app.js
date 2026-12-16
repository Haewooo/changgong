(()=>{var bl={name:"Skyrush",version:"2.1.0",storageKey:"skyrush.v1"},Oa=[{id:"nyc",group:"city",name:"\uB274\uC695 \xB7 \uB9E8\uD574\uD2BC",lat:40.672,lon:-74.04,alt:520,heading:28,airborne:!0,bundle:.5},{id:"tokyo",group:"city",name:"\uB3C4\uCFC4 \xB7 \uB3C4\uCFC4\uB9CC",lat:35.6,lon:139.82,alt:650,heading:320,airborne:!0,bundle:.5},{id:"paris",group:"city",name:"\uD30C\uB9AC \xB7 \uC5D0\uD3A0\uD0D1",lat:48.836,lon:2.258,alt:450,heading:48,airborne:!0,bundle:.5},{id:"london",group:"city",name:"\uB7F0\uB358 \xB7 \uD15C\uC2A4\uAC15",lat:51.503,lon:-.005,alt:480,heading:272,airborne:!0,bundle:.5},{id:"dubai",group:"city",name:"\uB450\uBC14\uC774 \xB7 \uBD80\uB974\uC988 \uD560\uB9AC\uD30C",lat:25.155,lon:55.215,alt:700,heading:52,airborne:!0,bundle:.5},{id:"sf",group:"city",name:"\uC0CC\uD504\uB780\uC2DC\uC2A4\uCF54 \xB7 \uAE08\uBB38\uAD50",lat:37.809,lon:-122.56,alt:380,heading:78,airborne:!0,bundle:.5},{id:"sydney",group:"city",name:"\uC2DC\uB4DC\uB2C8 \xB7 \uC624\uD398\uB77C \uD558\uC6B0\uC2A4",lat:-33.838,lon:151.29,alt:420,heading:252,airborne:!0,bundle:.5},{id:"hongkong",group:"city",name:"\uD64D\uCF69 \xB7 \uBE45\uD1A0\uB9AC\uC544 \uD56D",lat:22.292,lon:114.235,alt:520,heading:272,airborne:!0,bundle:.5},{id:"singapore",group:"city",name:"\uC2F1\uAC00\uD3EC\uB974 \xB7 \uB9C8\uB9AC\uB098 \uBCA0\uC774",lat:1.245,lon:103.9,alt:480,heading:318,airborne:!0,bundle:.5},{id:"rio",group:"city",name:"\uB9AC\uC6B0\uB370\uC790\uB124\uC774\uB8E8 \xB7 \uC288\uAC70\uB85C\uD504",lat:-22.995,lon:-43.12,alt:600,heading:322,airborne:!0,bundle:.5},{id:"seoul",name:"\uC11C\uC6B8 \xB7 \uD55C\uAC15",lat:37.5326,lon:126.99,alt:1200,heading:80,airborne:!0},{id:"jeju",name:"\uC81C\uC8FC \xB7 \uD55C\uB77C\uC0B0",lat:33.36,lon:126.45,alt:2400,heading:100,airborne:!0},{id:"fuji",name:"\uD6C4\uC9C0\uC0B0",lat:35.27,lon:138.6,alt:3200,heading:60,airborne:!0},{id:"alps",name:"\uC54C\uD504\uC2A4 \xB7 \uB9C8\uD130\uD638\uB978",lat:45.93,lon:7.55,alt:4300,heading:70,airborne:!0},{id:"canyon",name:"\uADF8\uB79C\uB4DC \uCE90\uB2C8\uC5B8",lat:36.07,lon:-112.25,alt:2600,heading:90,airborne:!0},{id:"everest",name:"\uC5D0\uBCA0\uB808\uC2A4\uD2B8",lat:27.9,lon:86.8,alt:9500,heading:60,airborne:!0},{id:"runway",name:"\uAE40\uD3EC\uACF5\uD56D \uD65C\uC8FC\uB85C",lat:37.5655,lon:126.7805,alt:0,heading:143,airborne:!1},{id:"orbit",name:"\uC9C0\uAD6C \uC800\uADA4\uB3C4 \xB7 400 km",lat:30,lon:110,alt:4e5,heading:80,orbit:!0}],bi={url:"https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png",local:"data/terrarium/{z}/{x}/{y}.png",maxZoom:15,bundledGlobalZoom:4,bundledRegionZoom:10,bundledRegionKm:30,downloadZoom:12,credit:"Terrain: Mapzen Terrain Tiles \xB7 AWS Open Data (SRTM, GMTED, ETOPO1)"},li={source:"https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/GoogleMapsCompatible/{z}/{y}/{x}.jpg",local:"data/imagery/{z}/{x}/{y}.jpg",globalZoom:5,regions:[{zMin:6,zMax:12,km:30},{zMin:13,zMax:14,km:12}],credit:"Sentinel-2 cloudless 2016 \u2013 s2maps.eu by EOX IT Services GmbH (CC BY 4.0, contains modified Copernicus Sentinel data 2016)"},os=[{id:"esri",name:"\uACE0\uD574\uC0C1\uB3C4 (Esri)",url:"https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",maxZoom:19,offline:!1,credit:"Powered by Esri \xB7 Source: Esri, Maxar, Earthstar Geographics, and the GIS User Community"},{id:"s2",name:"Sentinel-2",url:li.source,maxZoom:14,credit:li.credit},{id:"off",name:"\uB0B4\uC7A5\uB9CC",url:null}],Fa={endpoints:["https://overpass-api.de/api/interpreter","https://overpass.private.coffee/api/interpreter"],credit:"\uAC74\uBB3C: \xA9 OpenStreetMap contributors (ODbL)"},Vf={keyHelp:"https://developers.google.com/maps/documentation/tile/get-api-key"},as={day:"textures/earth-day.jpg",night:"textures/earth-night.jpg",clouds:"textures/clouds.png",credit:"Earth imagery: NASA Blue Marble / Black Marble"},Mn={earth:{id:"earth",name:"\uC9C0\uAD6C",en:"EARTH",radii:[6378137,6378137,63567523142e-4],gm:3986004418e5,rotation:72921159e-12,air:{rho0:1.225,H:8500,gamma:1.4,R:287.05,T0:288.15,lapse:.0065,Tmin:216.65,oxygen:!0,humid:!0},space:1e5,orbitAlt:4e5,water:!0},moon:{id:"moon",name:"\uB2EC",en:"MOON",radii:[1737400,1737400,1737400],gm:49048695e5,rotation:26617e-10,air:null,space:15e3,orbitAlt:1e5,dem:{src:"lola",globalPpd:16,scale:.5},imagery:{url:"https://trek.nasa.gov/tiles/Moon/EQ/LRO_WAC_Mosaic_Global_303ppd_v02/1.0.0/default/default028mm/{z}/{y}/{x}.jpg",maxLevel:8,bundleGlobal:3,credit:"Moon: NASA/GSFC/Arizona State University LRO WAC mosaic via NASA Trek \xB7 LRO LOLA elevation (NASA PDS)"},sky:{tint:[0,0,0]},sites:[{id:"apollo11",name:"\uACE0\uC694\uC758 \uBC14\uB2E4 \xB7 \uC544\uD3F4\uB85C 11\uD638",lat:.674,lon:23.473,ppd:256,box:[4,4]},{id:"apollo17",name:"\uD0C0\uC6B0\uB8E8\uC2A4-\uB9AC\uD2B8\uB85C \uACC4\uACE1 \xB7 \uC544\uD3F4\uB85C 17\uD638",lat:20.19,lon:30.77,ppd:256,box:[4,4]},{id:"tycho",name:"\uD2F0\uCF54 \uD06C\uB808\uC774\uD130",lat:-43.31,lon:-11.36,ppd:128,box:[5,6]}]},mars:{id:"mars",name:"\uD654\uC131",en:"MARS",radii:[3396190,3396190,3376200],gm:4282837e7,rotation:7088218e-11,air:{rho0:.02,H:11100,gamma:1.29,R:188.9,T0:210,lapse:.0025,Tmin:150,oxygen:!1,humid:!1,rayleigh:[199e-7,136e-7,58e-7],mie:3e-6},space:8e4,orbitAlt:2e5,dem:{src:"mola",globalPpd:16,scale:1},imagery:{url:"https://trek.nasa.gov/tiles/Mars/EQ/Mars_Viking_MDIM21_ClrMosaic_global_232m/1.0.0/default/default028mm/{z}/{y}/{x}.jpg",maxLevel:7,bundleGlobal:3,credit:"Mars: NASA/USGS Viking MDIM 2.1 colour mosaic via NASA Trek \xB7 MGS MOLA elevation (NASA PDS)"},sites:[{id:"jezero",name:"\uC608\uC81C\uB85C \uD06C\uB808\uC774\uD130 \xB7 \uD37C\uC11C\uBE44\uC5B4\uB7F0\uC2A4",lat:18.44,lon:77.45,ppd:128,box:[4,4]},{id:"gale",name:"\uAC8C\uC77C \uD06C\uB808\uC774\uD130 \xB7 \uD050\uB9AC\uC624\uC2DC\uD2F0",lat:-4.59,lon:137.44,ppd:128,box:[5,5]},{id:"olympus",name:"\uC62C\uB9BC\uD478\uC2A4 \uC0B0",lat:18.65,lon:-133.8,ppd:32,box:[16,20]},{id:"valles",name:"\uB9C8\uB9AC\uB124\uB9AC\uC2A4 \uD611\uACE1",lat:-10.5,lon:-72.5,ppd:32,box:[10,20]}]}},vb=[{planet:"earth",id:"earth-orbit",name:"\uC9C0\uAD6C \uC800\uADA4\uB3C4",lat:30,lon:110},...["moon","mars"].flatMap(n=>Mn[n].sites.map(e=>({planet:n,id:e.id,name:e.name,lat:e.lat,lon:e.lon})))],Xn={nozzle:[-7.6,2,.89],vtol:[-1.6,0,-.45],wingtip:[-4.2,6.95,.45],strobe:[-5.4,2.25,3.12],eye:[2.8,0,1.85],pivots:{gearN:[0,-.12,5],gearL:[1.75,-.3,-2.6],gearR:[-1.75,-.3,-2.6],nozzleL:[2,.89,-7.42],nozzleR:[-2,.89,-7.42]}},Vi={mass:18e3,wingArea:52,noseRadius:.5,wheelbase:6.5,gearHeight:2.2,clAlpha:3.6,alphaMax:.45,alphaStall:.52,alphaNeg:.2,alphaRate:1.4,gMax:9,gMin:-3,bankMax:1.3,rollRate:3.2,rcsRate:.6,rotateMax:.24,rollMu:.02,brakeMu:.45,substep:1/120,engines:{dry:15e4,wet:25e4,ramArea:4.5,scramMax:65e4,fusion:46e4,fusionVac:16e5},faAccel:6,hover:{climb:30,maxDescent:1500,maxSpeed:85},overdrive:{thrustG:45,time:6,decay:3,cooldown:50,shield:.06,phases:[["inlet",1.4],["ramjet",1.2],["scram",1.3],["ignite",.7]]},gearTime:3.6,ftl:{charge:3,warp:4,arrive:2.5},landing:{maxSink:7,maxSpeed:470,maxBank:.35,maxPitch:.33,minPitch:-.12}},Sl=[["\uC11C\uC6B8",37.5665,126.978],["\uBD80\uC0B0",35.1796,129.0756],["\uC81C\uC8FC",33.4996,126.5312],["\uD3C9\uC591",39.0392,125.7625],["\uB3C4\uCFC4",35.6762,139.6503],["\uC624\uC0AC\uCE74",34.6937,135.5023],["\uC0BF\uD3EC\uB85C",43.0618,141.3545],["\uBCA0\uC774\uC9D5",39.9042,116.4074],["\uC0C1\uD558\uC774",31.2304,121.4737],["\uD64D\uCF69",22.3193,114.1694],["\uD0C0\uC774\uBCA0\uC774",25.033,121.5654],["\uB9C8\uB2D0\uB77C",14.5995,120.9842],["\uBC29\uCF55",13.7563,100.5018],["\uD558\uB178\uC774",21.0278,105.8342],["\uC2F1\uAC00\uD3EC\uB974",1.3521,103.8198],["\uC790\uCE74\uB974\uD0C0",-6.2088,106.8456],["\uB274\uB378\uB9AC",28.6139,77.209],["\uBB44\uBC14\uC774",19.076,72.8777],["\uCE74\uD2B8\uB9CC\uB450",27.7172,85.324],["\uB450\uBC14\uC774",25.2048,55.2708],["\uCE74\uC774\uB85C",30.0444,31.2357],["\uC774\uC2A4\uD0C4\uBD88",41.0082,28.9784],["\uBAA8\uC2A4\uD06C\uBC14",55.7558,37.6173],["\uD30C\uB9AC",48.8566,2.3522],["\uB7F0\uB358",51.5074,-.1278],["\uBCA0\uB97C\uB9B0",52.52,13.405],["\uB85C\uB9C8",41.9028,12.4964],["\uB9C8\uB4DC\uB9AC\uB4DC",40.4168,-3.7038],["\uCDE8\uB9AC\uD788",47.3769,8.5417],["\uCCB4\uB974\uB9C8\uD2B8",46.0207,7.7491],["\uB808\uC774\uCEAC\uBE44\uD06C",64.1466,-21.9426],["\uB274\uC695",40.7128,-74.006],["\uC6CC\uC2F1\uD134 D.C.",38.9072,-77.0369],["\uC2DC\uCE74\uACE0",41.8781,-87.6298],["\uB85C\uC2A4\uC564\uC824\uB808\uC2A4",34.0522,-118.2437],["\uC0CC\uD504\uB780\uC2DC\uC2A4\uCF54",37.7749,-122.4194],["\uB77C\uC2A4\uBCA0\uC774\uAC70\uC2A4",36.1699,-115.1398],["\uADF8\uB79C\uB4DC \uCE90\uB2C8\uC5B8 \uBE4C\uB9AC\uC9C0",36.0544,-112.1401],["\uC2DC\uC560\uD2C0",47.6062,-122.3321],["\uBC34\uCFE0\uBC84",49.2827,-123.1207],["\uD1A0\uB860\uD1A0",43.6532,-79.3832],["\uBA55\uC2DC\uCF54\uC2DC\uD2F0",19.4326,-99.1332],["\uD638\uB180\uB8F0\uB8E8",21.3069,-157.8583],["\uC0C1\uD30C\uC6B8\uB8E8",-23.5505,-46.6333],["\uB9AC\uC6B0\uB370\uC790\uB124\uC774\uB8E8",-22.9068,-43.1729],["\uBD80\uC5D0\uB178\uC2A4\uC544\uC774\uB808\uC2A4",-34.6037,-58.3816],["\uC2DC\uB4DC\uB2C8",-33.8688,151.2093],["\uBA5C\uBC84\uB978",-37.8136,144.9631],["\uC624\uD074\uB79C\uB4DC",-36.8485,174.7633],["\uCF00\uC774\uD504\uD0C0\uC6B4",-33.9249,18.4241],["\uB098\uC774\uB85C\uBE44",-1.2921,36.8219],["\uD6C4\uC9C0\uC0B0",35.3606,138.7274],["\uC5D0\uBCA0\uB808\uC2A4\uD2B8",27.9881,86.925],["\uD55C\uB77C\uC0B0",33.3617,126.5292]];var cs=9.80665,U0=5670374e-14,$t=(n,e,t)=>n<e?e:n>t?t:n,wl=n=>Math.atan2(Math.sin(n),Math.cos(n)),Gf=(n,e,t)=>{let i=$t((t-n)/(e-n),0,1);return i*i*(3-2*i)},pn=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2],pi=(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],ln=n=>Math.hypot(n[0],n[1],n[2]),dn=(n,e)=>[n[0]*e,n[1]*e,n[2]*e],qt=(n,e,t)=>[n[0]+e[0]*t,n[1]+e[1]*t,n[2]+e[2]*t],jt=n=>{let e=ln(n)||1;return[n[0]/e,n[1]/e,n[2]/e]},cn=(n,e)=>qt(n,e,-pn(n,e));function zs(n,e,t){let i=Math.cos(t),r=Math.sin(t),s=pi(e,n),o=pn(e,n)*(1-i);return[n[0]*i+s[0]*r+e[0]*o,n[1]*i+s[1]*r+e[1]*o,n[2]*i+s[2]*r+e[2]*o]}function Dr(n,e,t,i){let r=n.radii[0],s=n.radii[2],o=1-s*s/(r*r),a=Math.sin(t),c=Math.cos(t),l=r/Math.sqrt(1-o*a*a);return[(l+i)*c*Math.cos(e),(l+i)*c*Math.sin(e),(l*(1-o)+i)*a]}function Xo(n,e){let t=n.radii[0],i=n.radii[2],r=1-i*i/(t*t),s=Math.atan2(e[1],e[0]),o=Math.hypot(e[0],e[1]);if(r===0)return{lon:s,lat:Math.atan2(e[2],o),alt:ln(e)-t};let a=Math.atan2(e[2],o*(1-r)),c=0;for(let l=0;l<3;l++){let h=Math.sin(a),u=t/Math.sqrt(1-r*h*h),f=Math.cos(a);c=Math.abs(f)>1e-6?o/f-u:Math.abs(e[2])-u*(1-r),a=Math.atan2(e[2],o*(1-r*u/(u+c)))}return{lon:s,lat:a,alt:c}}function Gi(n,e){let t=Math.sin(n),i=Math.cos(n),r=Math.sin(e),s=Math.cos(e);return{e:[-t,i,0],n:[-r*i,-r*t,s],u:[s*i,s*t,r]}}var Tl=n=>(2*n.radii[0]+n.radii[2])/3,ka=[[0,1.225,288.15],[11e3,.3639,216.65],[2e4,.08803,216.65],[32e3,.01322,228.65],[47e3,.001427,270.65],[51e3,86e-5,270.65],[71e3,642e-7,214.65],[86e3,696e-8,186.87],[1e5,56e-8,195],[12e4,222e-10,360],[15e4,208e-11,634],[2e5,254e-12,854],[3e5,192e-13,976],[4e5,28e-13,996],[6e5,114e-15,1e3],[1e6,3e-15,1e3]];function Wf(n,e){let t=n.air;if(!t||e>12e5)return{rho:0,T:0,a:0};let i,r;if(n.id==="earth"){let s=0;for(;s<ka.length-2&&e>ka[s+1][0];)s++;let[o,a,c]=ka[s],[l,h,u]=ka[s+1],f=(e-o)/(l-o);i=a*Math.pow(h/a,f),r=$t(c+(u-c)*f,180,1e3)}else i=t.rho0*Math.exp(-e/t.H),r=Math.max(t.Tmin,t.T0-t.lapse*Math.max(0,e));return{rho:i,T:r,a:Math.sqrt(t.gamma*t.R*Math.min(r,300))}}function Xf(n,e){return n<.9?e.clAlpha:n<1.2?e.clAlpha*1.08:$t(4/Math.sqrt(n*n-1),1,e.clAlpha*1.08)}function qf(n,e,t,i={}){let r=Math.abs(e),s=Math.sign(e)||1,o=Xf(n,t),a=t.alphaStall,c=r<=a?o*r:o*a*Math.max(.3,1-(r-a)*1.8);n>4&&(c=Math.max(c,2*Math.sin(r)**2*Math.cos(r))),i.flaps&&(c+=.3*$t(1-n/.6,0,1)),c*=s;let l=n<.85?.018:n<1.05?.018+.027*(n-.85)/.2:n<1.25?.045:Math.max(.022,.045*Math.sqrt(1.25/n)),h=n<1?.11:.11+.12*Math.min(3,n-1),u=l+h*c*c+(r>a?1.6*Math.sin(r)**2:0);return i.gear&&(u+=.025*+i.gear),i.airbrake&&(u+=.08),{cl:c,cd:u,cla:o}}var $f=(n,e)=>!!(n.air&&n.air.oxygen&&e.rho>.003);function Al(n,e,t,i){let r=e.rho/1.225,s=Math.pow(r,.7)*(1+.3*Math.min(t,2.2))*(1-Gf(2.6,3.4,t)),o=n.engines;return(o.dry*Math.min(i,1)+(o.wet-o.dry)*$t((i-1)/.2,0,1))*s}function El(n,e,t,i){if(e.rho<2e-5)return 0;let r=Gf(1.8,3,t)*$t(1-(t-3)/18,.15,1);return Math.min(n.engines.scramMax,i*n.engines.ramArea*r)}function N0(n,e,t,i){if(n.hover)return"VTOL";if(n.rocket||!$f(n.P,e))return"FUSION";let r=t>1.8?El(n.F,e,t,i):0,s=Al(n.F,e,t,1.2);return n.thr>1.001&&e.rho<.09&&Math.max(r,s)<.45*n.F.mass*cs?"FUSION":r>s?"SCRAMJET":n.thr>1.001?"AFTERBURNER":"TURBOFAN"}function O0(n,e,t,i){let r=n.F,s=n.spool;switch(n.engine){case"TURBOFAN":case"AFTERBURNER":return Al(r,e,t,s);case"SCRAMJET":return El(r,e,t,i)*s;case"FUSION":return(r.engines.fusion+(r.engines.fusionVac-r.engines.fusion)*$t(1-i/50,0,1)*(e.rho<1e-4?1:0))*s;default:return 0}}var Yf=n=>!!(n.air&&n.air.rho0>.3),Kf=n=>n.phases.reduce((e,t)=>e+t[1],0);function Zf(n,e){let t=0;for(let[i,r]of n.phases){if(e<t+r)return{name:i,k:(e-t)/r};t+=r}return null}function jf(n){let e=n.F.overdrive,t=n.od;if(t.state!=="charge")return null;let i=Zf(e,t.t);return i?{...i,all:t.t/Kf(e)}:null}function F0(n){if(n.state==="burst")return{engine:"SCRAMJET",mul:1.3};switch(n.phase){case"inlet":return{engine:"AFTERBURNER",mul:.85};case"ramjet":return{engine:"RAMJET",mul:1};case"scram":case"ignite":return{engine:"SCRAMJET",mul:1.15};default:return null}}function Rl(n,e,t){return{F:n,P:e,pid:t,p:[0,0,0],v:[0,0,0],f:[1,0,0],u:[0,0,1],L:[0,0,1],alpha:0,phi:0,theta:0,gammaRef:null,lon:0,lat:0,alt:0,ground:0,agl:1e9,heading:0,pitch:0,roll:0,kmh:0,gs:0,vs:0,mach:0,q:0,rho:0,aoa:0,gload:1,vInertial:0,thr:0,spool:0,thrust:0,engine:"TURBOFAN",detent:0,gear:!1,gearPos:0,onGround:!1,brake:!1,airbrake:!1,hover:!1,rocket:!1,fa:!0,skin:288,heatC:15,shield:0,plasma:0,stall:!1,crashT:0,t:0,od:{state:"idle",t:0,cd:0,heat:0,warp:0,phase:null,inlet:0},ftl:{state:"idle",t:0,dest:null},orbit:null,orbitT:0,target:null,pendingAgl:null}}function Jf(n,e=Vi,t=n.planet||"earth"){let i=Mn[t],r=Rl(e,i,t);if(n.orbit)return k0(r,t,n),r;let s=n.lon*Math.PI/180,o=n.lat*Math.PI/180,a=(n.heading||0)*Math.PI/180,c=Gi(s,o),l=jt(qt(dn(c.n,Math.cos(a)),c.e,Math.sin(a)));return r.p=Dr(i,s,o,n.alt||0),r.f=l,r.u=c.u,r.L=c.u,n.agl!=null&&(r.pendingAgl=n.agl),n.airborne===!1?(r.onGround=!0,r.gear=!0,r.gearPos=1,r.pendingAgl=e.gearHeight):n.hover||!Yf(i)?(r.hover=!0,r.gear=!0,r.gearPos=1):(r.v=dn(l,172),r.thr=r.spool=.55,r.alpha=.05),Lr(r),r}function Qf(n,e,t){let i=Mn[e],r=Rl(n,i,e);return r.p=t.p.slice(),r.v=t.v.slice(),r.f=jt(t.f),r.u=jt(cn(t.u,r.f)),r.L=r.u,r.thr=r.spool=$t(t.thr??0,0,1),r.fa=t.fa??!0,r.skin=270,Lr(r),r.orbit=Il(r),r}function k0(n,e,t={}){let i=Mn[e],r={F:n.F,rocket:n.rocket};Object.assign(n,Rl(r.F,i,e),{rocket:r.rocket});let s=Tl(i),o=t.orbitAlt||i.orbitAlt,a=(t.lon||0)*Math.PI/180,c=(t.lat||0)*Math.PI/180,l=t.site?e==="moon"?24e4:e==="mars"?65e4:0:0,h=l/s,u=-Math.PI/2,f=Math.asin(Math.sin(c)*Math.cos(h)+Math.cos(c)*Math.sin(h)*Math.cos(u)),d=a+Math.atan2(Math.sin(u)*Math.sin(h)*Math.cos(c),Math.cos(h)-Math.sin(c)*Math.sin(f)),m=(t.heading??90)*Math.PI/180;if(l){let y=Math.sin(a-d)*Math.cos(c),w=Math.cos(f)*Math.sin(c)-Math.sin(f)*Math.cos(c)*Math.cos(a-d);m=Math.atan2(y,w)}let x=Gi(d,f),g=jt(qt(dn(x.n,Math.cos(m)),x.e,Math.sin(m)));n.p=Dr(i,d,f,o);let p=Math.sqrt(i.gm/ln(n.p));return n.v=qt(dn(g,p),pi([0,0,i.rotation],n.p),-1),n.f=g,n.u=x.u,n.L=x.u,n.skin=270,n.target=t.site?{lon:a,lat:c,name:t.name}:null,Lr(n),n.orbit=Il(n),n}function ed(n){return n.crashT>0?"CRASH":n.ftl.state==="charge"?"FTL CHARGE":n.ftl.state==="warp"||n.ftl.state==="arrive"?"FTL":n.od.state==="charge"?"MODE CHANGE":n.od.state==="burst"?"OVERDRIVE":n.onGround?n.gs<.3?"PARKED":"TAXI":n.hover?"HOVER":n.alt>n.P.space?n.orbit&&n.orbit.pe>n.P.space?"ORBIT":"SPACE":n.stall?"STALL":n.mach>=5?"HYPERSONIC":n.mach>=1?"SUPERSONIC":"CRUISE"}var sr=n=>n.alt>n.P.space&&n.agl>3e3;function td(n,e,t,i){let r=n.F,s=[];if(n.t+=t,n.crashT>0)return n.crashT-=t,n.crashT<=0&&Ba(n,i),s;if(n.pendingAgl!=null){let y=i(n.lon,n.lat);n.p=Dr(n.P,n.lon,n.lat,(n.P.water?Math.max(y,0):y)+n.pendingAgl),n.pendingAgl=null,Lr(n)}let o=n.ftl;if(o.state==="warp")return o.t+=t,s;o.state==="arrive"&&(o.t+=t,o.t>r.ftl.arrive&&(o.state="idle")),e.thrSet!=null&&(n.thr=$t(e.thrSet,0,1.2));let a=((e.thrUp||0)-(e.thrDown||0))*.5*t;if(a){let y=n.thr;n.thr=$t(n.thr+a,0,1.2),y<1&&n.thr>1&&(n.thr=1,n.detent=.35)}n.detent>0&&(n.detent-=t,n.thr=Math.min(n.thr,1)),n.brake=!!e.brake,n.airbrake=n.brake&&!n.onGround,e.gearToggle&&(n.onGround?s.push(["toast","\uC9C0\uC0C1\uC5D0\uC11C\uB294 \uBC14\uD034\uB97C \uC62C\uB9B4 \uC218 \uC5C6\uC5B4\uC694"]):(n.gear=!n.gear,s.push(["gear",n.gear])));let c=n.gear?1:0;n.gearPos!==c&&(n.gearPos=$t(n.gearPos+Math.sign(c-n.gearPos)*(t/r.gearTime),0,1),n.gearPos===c&&s.push(["gearLocked",n.gear])),e.rocketToggle&&(n.rocket=!n.rocket,s.push(["toast",n.rocket?"\uD575\uC735\uD569 \uB85C\uCF13 \xB7 \uC218\uB3D9":"\uC5D4\uC9C4 \uC790\uB3D9 \uC120\uD0DD"])),e.hoverToggle&&B0(n,s),e.faToggle&&(n.fa=!n.fa,s.push(["toast",n.fa?"\uBE44\uD589 \uBCF4\uC870 \uCF2C \xB7 \uAE30\uC218 \uBC29\uD5A5\uC73C\uB85C \uB0A0\uC544\uAC00\uC694":"\uBE44\uD589 \uBCF4\uC870 \uB054 \xB7 \uC21C\uC218 \uB274\uD134 \uBE44\uD589 (\uADA4\uB3C4)"]));let l=n.od,h=r.overdrive;if(e.overdrive&&(sr(n)?o.state==="idle"&&s.push(["ftlMenu"]):l.state==="idle"&&(l.cd>0?s.push(["toast",`OVERDRIVE \uCFE8\uB2E4\uC6B4 ${Math.ceil(l.cd)}\uCD08`]):n.onGround||n.hover||n.mach<1||n.rho<1e-4?s.push(["toast",n.P.air?"\uB300\uAE30 \uC911 \uCD08\uC74C\uC18D \uBE44\uD589\uC5D0\uC11C\uB9CC OVERDRIVE\uB97C \uC4F8 \uC218 \uC788\uC5B4\uC694":"\uC6B0\uC8FC\uC5D0\uC11C\uB294 \uCD08\uAD11\uC18D(FTL)\uC744 \uC4F8 \uC218 \uC788\uC5B4\uC694. \uB354 \uB192\uC774 \uC62C\uB77C\uAC00\uC138\uC694"]):(l.state="charge",l.t=0,l.phase=null,s.push(["charge"])))),l.t+=t,l.state==="charge"){let y=Zf(h,l.t);y&&y.name!==l.phase&&(l.phase=y.name,s.push(["odPhase",y.name]))}l.state==="charge"&&l.t>=Kf(h)?(l.state="burst",l.t=0,l.phase=null,s.push(["overdrive"])):l.state==="burst"&&l.t>=h.time?(l.state="decay",l.t=0,l.cd=n.noCooldown?0:h.cooldown,l.heat=1):l.state==="decay"&&l.t>=h.decay&&(l.state="idle"),(l.state==="idle"||l.state==="decay")&&(l.cd=n.noCooldown?0:Math.max(0,l.cd-t)),l.heat=Math.max(0,l.heat-t/20);let u=l.state==="charge"?$t(l.t/h.phases[0][1],0,1):l.state==="burst"?1:l.state==="decay"?1-l.t/h.decay:0;l.inlet+=(u-l.inlet)*Math.min(1,t*6);let f=l.state==="burst"?1:l.state==="decay"?1-l.t/h.decay:0;if(l.warp+=(f-l.warp)*Math.min(1,t*4),o.state==="charge"&&(o.t+=t,o.t>=r.ftl.charge))return o.state="warp",o.t=0,s.push(["ftlJump",o.dest]),s;let d=n.mach,m=n.engine,x=Math.max(1,Math.ceil(t/r.substep)),g=t/x;for(let y=0;y<x;y++)z0(n,e,g,s);Lr(n);let p=i(n.lon,n.lat);if(n.ground=p,n.agl=n.alt-p,n.onGround)if(n.hover&&n.vs>.3&&n.agl>r.gearHeight)n.onGround=!1,s.push(["takeoff"]);else{if(n.P.water&&p<=.5&&n.gs>3)return Cl(n,s,"\uBC14\uB2E4\uB85C \uAD74\uB7EC \uB4E4\uC5B4\uAC14\uC5B4\uC694");n.hover&&(n.v=cn(n.v,Gi(n.lon,n.lat).u)),n.p=Dr(n.P,n.lon,n.lat,p+r.gearHeight),Lr(n),n.agl=r.gearHeight}else n.agl<=r.gearHeight&&W0(n,p,s);return n.crashT>0||(d<1&&n.mach>=1&&n.rho>.01&&!n.onGround&&s.push(["boom"]),m!==n.engine&&s.push(["engine",n.engine]),(n.orbitT-=t)<=0&&(n.orbitT=.25,n.orbit=Il(n))),s}function B0(n,e){if(n.hover){n.hover=!1;let t=ln(n.v);n.L=t>1?jt(cn(n.u,dn(n.v,1/t))):n.u,n.alpha=.05,n.onGround||(n.thr=Math.max(n.thr,.7)),e.push(["toast","\uBE44\uD589 \uBAA8\uB4DC"])}else{if(n.q>25e3&&!sr(n)){e.push(["toast","\uB108\uBB34 \uBE68\uB77C\uC694. 650 km/h \uC544\uB798\uC5D0\uC11C VTOL\uC744 \uCF1C\uC138\uC694"]);return}n.hover=!0,n.gear=!0,n.thr=0,e.push(["toast",n.onGround?"VTOL \xB7 W\uB85C \uB5A0\uC624\uB974\uAE30":sr(n)?"\uD558\uAC15 \uC720\uB3C4 \xB7 \uC18D\uB3C4\uB97C \uC904\uC774\uB294 \uC911 \xB7 S\uB85C \uB0B4\uB824\uAC00\uAE30":"VTOL \xB7 W/S \uC0C1\uC2B9\xB7\uD558\uAC15 \xB7 \uC2A4\uB85C\uD2C0\uB85C \uC804\uC9C4"])}}function z0(n,e,t,i){let r=n.F,s=n.P,o=Xo(s,n.p),c=Gi(o.lon,o.lat).u,l=ln(n.p),h=s.gm/(l*l),u=dn(n.p,-h/l),f=[0,0,s.rotation],d=qt(dn(pi(f,n.v),-2),pi(f,pi(f,n.p)),-1),m=Wf(s,o.alt),x=ln(n.v),g=x>.5?dn(n.v,1/x):n.f,p=m.a?x/m.a:0,y=.5*m.rho*x*x,w=e.sens||1,_=$t((e.pitch||0)*w,-1,1),R=$t(e.steer||0,-1,1),A=r.mass,E=r.overdrive,U=n.od.state==="burst"?E.shield:n.od.state==="decay"?E.shield+(1-E.shield)*(n.od.t/E.decay):1;n.engine=N0(n,m,p,y);let S=n.engine==="FUSION"||n.engine==="VTOL"?2.5:n.engine==="SCRAMJET"?1.2:.7,M=n.hover?0:n.thr;n.spool+=$t(M-n.spool,-S*t*1.4,S*t);let O=O0(n,m,p,y),L=n.od.state==="charge"||n.od.state==="burst"?F0(n.od):null;L&&$f(s,m)&&(n.engine=L.engine,O=Math.max(Al(r,m,p,1.2),El(r,m,p,y))*L.mul);let P=null,k=n.onGround&&!n.hover;if(k)G0(n,t,{up:c,atm:m,gmag:h,M:p,q:y,pin:_,steer:R,m:A,thrust:O},i);else if(n.hover)P=V0(n,t,{up:c,gvec:u,cor:d,V:x,q:y,pin:_,steer:R,sens:w,m:A,geo:o,rho:m.rho}),O=ln(P);else if(s.air&&y>250&&x>15)H0(n,t,{up:c,vhat:g,V:x,M:p,q:y,pin:_,steer:R,sens:w,m:A,gmag:h,r:l,apBank:e.apBank,apGamma:e.apGamma});else{let ee=pi(n.f,n.u),W=_*r.rcsRate*t,oe=R*r.rcsRate*.8*w*t;if(n.f=jt(zs(n.f,ee,W)),n.u=jt(zs(n.u,ee,W)),n.f=jt(zs(n.f,n.u,-oe)),n.u=jt(cn(n.u,n.f)),n.L=n.u,n.stall=!1,n.fa&&y<50&&!n.onGround&&n.thr>.04){let N=pn(n.v,n.f),z=qt(n.v,n.f,-Math.max(0,N)),ie=qt(dn(z,-.9),cn(qt(u,d,1),n.f),-1),Me=ln(ie),G=r.faAccel*cs;Me>G&&(ie=dn(ie,G/Me)),P=qt(dn(n.f,O),ie,A)}if(s.air&&x>15&&y>5){let N=$t(y/250,0,1)*t*.8;n.f=jt(qt(n.f,cn(g,n.f),N)),n.u=jt(cn(n.u,n.f))}}n.thrust=O;let B=[0,0,0];if(!k&&m.rho>0&&x>1){let ee=Math.atan2(-pn(n.v,n.u),pn(n.v,n.f)),W=qf(p,ee,r,{gear:n.gearPos,airbrake:n.airbrake,flaps:n.gear}),oe=cn(n.u,g);ln(oe)>.001&&(B=qt(B,jt(oe),y*r.wingArea*W.cl*U)),B=qt(B,g,-y*r.wingArea*W.cd*U);let N=pi(n.f,n.u);B=qt(B,N,-pn(n.v,N)*y*r.wingArea*.002/Math.max(x,1)),n.aoa=ee}else n.aoa=k?n.theta:0;P?B=qt(B,P,1):k||(B=qt(B,n.f,O)),n.od.state==="burst"&&!k&&(B=qt(B,n.f,E.thrustG*cs*A));let V=dn(B,1/A);if(k?n.gload=1:(n.gload=pn(V,n.u)/cs,n.v=[n.v[0]+(V[0]+u[0]+d[0])*t,n.v[1]+(V[1]+u[1]+d[1])*t,n.v[2]+(V[2]+u[2]+d[2])*t]),n.p=qt(n.p,n.v,t),m.rho>0){let W=(s.id==="mars"?19e-5:174e-6)*Math.sqrt(m.rho/r.noseRadius)*x*x*x,oe=n.od.state==="burst"||n.ftl.state!=="idle"||n.skin>1650;n.shield+=((oe?1:0)-n.shield)*Math.min(1,t*2);let N=W*(1-.85*n.shield),z=m.T*(1+.18*p*p),ie=Math.pow(N/(.85*U0),.25),Me=Math.max(Math.min(m.T,320),Math.min(z,ie));n.skin+=(Me-n.skin)*Math.min(1,t/5),n.plasma=$t((W-3e5)/2e6,0,1)}else n.skin+=(285-n.skin)*Math.min(1,t/30),n.plasma=0,n.shield+=((n.ftl.state!=="idle"?1:0)-n.shield)*Math.min(1,t*2)}function H0(n,e,t){let i=n.F,{up:r,vhat:s,V:o,M:a,q:c,pin:l,steer:h,sens:u,m:f,gmag:d,r:m}=t,x=cn(n.L,s);ln(x)<.2&&(x=cn(n.u,s)),ln(x)<.2&&(x=cn(r,s)),x=jt(x);let g=cn(r,s),p=n.phi;if(ln(g)>.05){let V=jt(g),ee=pi(s,V);p=Math.atan2(pn(x,ee),pn(x,V))}let y=Math.asin($t(pn(s,r),-1,1)),w=$t(c/6e3,.3,1),_=i.rollRate*u*w,R=0;if(Math.abs(h)>.03)R=h*_;else if(t.apBank!=null)R=$t(wl(t.apBank-p)*1.5,-.35*w,.35*w);else if(Math.abs(y)<1.3){let ee=Math.abs(p)>2.3?Math.sign(p)*Math.PI:Math.abs(p)<.52?0:p;R=$t(wl(ee-p)*1.5,-.8*w,.8*w)}x=jt(zs(x,s,R*e)),n.L=x,n.phi=wl(p+R*e);let A=Math.max(0,1-o*o/(d*m)),E=Math.cos(p),U=Math.abs(E)>.12,S=U?$t(Math.cos(y)*A*d/cs/(Math.sign(E)*Math.max(Math.abs(E),.25)),i.gMin,3):0,M;Math.abs(l)<.04&&U?(t.apGamma!=null?n.gammaRef=n.gammaRef==null?y:n.gammaRef+$t(t.apGamma-n.gammaRef,-.05*e,.05*e):n.gammaRef==null&&(n.gammaRef=y),M=S+Math.sign(E)*$t((n.gammaRef-y)*o/(cs*1.2),-2,2)):(n.gammaRef=null,M=S+(l>0?l*(i.gMax-S):l*(S-i.gMin))),M=$t(M,i.gMin,i.gMax);let O=n.gear?.3*$t(1-a/.6,0,1):0,L=(M*f*cs/(c*i.wingArea)-O)/Xf(a,i),P=$t(L,-i.alphaNeg,i.alphaMax);n.stall=L>i.alphaMax*1.02&&M>.5,n.alpha+=$t((P-n.alpha)*Math.min(1,e*7),-i.alphaRate*e,i.alphaRate*e);let k=Math.cos(n.alpha),B=Math.sin(n.alpha);n.f=jt(qt(dn(s,k),x,B)),n.u=jt(qt(dn(x,k),s,-B))}function V0(n,e,t){let i=n.F,{up:r,gvec:s,cor:o,V:a,q:c,pin:l,steer:h,sens:u,m:f,geo:d}=t,m=cn(n.f,r);ln(m)<.1&&(m=dn(cn(n.u,r),-1),ln(m)<.1&&(m=cn([0,0,1],r))),m=jt(zs(jt(m),r,-h*.9*u*e));let x=pi(m,r),g=Math.max(0,d.alt-(n.ground||0)),p=pn(n.v,r),y=i.engines.fusion*1.2/f,w=ln(s),_=Math.min(i.hover.maxDescent,Math.max(2.5,g/8),Math.sqrt(2*.45*Math.max(1,y-w)*Math.max(0,g-30))+2.5);t.rho>.01&&(_=Math.min(_,120));let R=l>0?l*i.hover.climb:l<0?l*_:0,A=cn(n.v,r),E=pn(A,m),U=pn(A,x),S=Math.min(n.thr,1)*i.hover.maxSpeed,M=.7,O=qt(qt(dn(m,(S-E)*M),x,-U*M),r,(R-p)*1.4),L=c>0&&a>1?dn(n.v,-c*i.wingArea*.06/(f*a)):[0,0,0],P=qt(qt(qt(O,s,-1),o,-1),L,-1),k=$t(pn(P,r),g>3e3?-.5*y:.02*y,y),B=cn(P,r),V=ln(B),ee=Math.sqrt(Math.max(0,y*y-k*k));P=qt(dn(r,k),B,V>ee?ee/V:1);let W=jt(P);if(Math.acos($t(pn(W,r),-1,1))>.44){let z=cn(W,r);W=ln(z)>1e-6?jt(qt(dn(r,Math.cos(.44)),jt(z),Math.sin(.44))):r}let N=Math.min(1,e*5);return n.u=jt(qt(n.u,qt(W,n.u,-1),N)),n.f=jt(cn(m,n.u)),n.L=n.u,n.alpha=0,n.stall=!1,dn(P,f)}function G0(n,e,t,i){let r=n.F,{up:s,atm:o,gmag:a,M:c,q:l,pin:h,steer:u,m:f,thrust:d}=t,m=cn(n.f,s);m=ln(m)>.1?jt(m):jt(cn(n.u,s));let x=Math.max(0,pn(n.v,m)),g=u*(.5-.43*$t(x/60,0,1));m=jt(zs(m,s,-x*Math.tan(g)*e/r.wheelbase));let p=.5*o.rho*65*65;h>.1&&o.rho>0&&l>p?n.theta=Math.min(r.rotateMax,n.theta+h*.14*e):n.theta=Math.max(0,n.theta-.2*e);let y=Math.cos(n.theta),w=Math.sin(n.theta);n.f=jt(qt(dn(m,y),s,w)),n.u=jt(qt(dn(s,y),m,-w));let _=qf(c,n.theta,r,{gear:!0,flaps:!0}),R=l*r.wingArea*_.cl,A=l*r.wingArea*_.cd,E=Math.max(0,f*a-R-d*w),U=(n.brake?r.brakeMu:r.rollMu)*E,S=d*y-A,M=x<=.05&&S<=U?0:Math.max(0,x+(S-U)/f*e);n.v=dn(m,M),n.L=s,n.alpha=n.theta,n.stall=!1,R+d*w>f*a*1.02&&n.theta>.04&&(n.onGround=!1,n.v=qt(n.v,s,.8),n.phi=0,i.push(["takeoff"]))}function W0(n,e,t){let i=n.F,r=i.landing,s=Math.max(0,-n.vs),o=null;if(n.P.water&&e<=.5?o="\uBC14\uB2E4\uC5D0 \uBE60\uC84C\uC5B4\uC694":n.gear?n.gearPos<.97?o="\uBC14\uD034\uAC00 \uB2E4 \uB0B4\uB824\uC640 \uACE0\uC815\uB418\uAE30 \uC804\uC5D0 \uB2FF\uC558\uC5B4\uC694":n.od.state==="burst"||n.od.state==="charge"?o="OVERDRIVE \uC911\uC5D0 \uC9C0\uBA74\uACFC \uCDA9\uB3CC\uD588\uC5B4\uC694":n.gs*3.6>r.maxSpeed?o=`\uB108\uBB34 \uBE68\uB77C\uC694 (${Math.round(n.gs*3.6)} km/h)`:s>r.maxSink?o=`\uB108\uBB34 \uC138\uAC8C \uB0B4\uB824\uC549\uC558\uC5B4\uC694 (\uD558\uAC15 ${s.toFixed(1)} m/s)`:Math.abs(n.roll)>r.maxBank?o="\uB0A0\uAC1C\uAC00 \uAE30\uC6B4 \uCC44\uB85C \uB2FF\uC558\uC5B4\uC694":n.pitch<r.minPitch?o="\uAE30\uC218\uBD80\uD130 \uB545\uC5D0 \uB2FF\uC558\uC5B4\uC694":n.pitch>r.maxPitch&&!n.hover&&(o="\uAF2C\uB9AC\uAC00 \uBA3C\uC800 \uB545\uC5D0 \uB2FF\uC558\uC5B4\uC694"):o="\uBC14\uD034\uB97C \uB0B4\uB9AC\uC9C0 \uC54A\uACE0 \uBD80\uB52A\uD614\uC5B4\uC694 (G \uD0A4)",o)return Cl(n,t,o);n.onGround=!0;let a=Gi(n.lon,n.lat).u;n.theta=$t(n.pitch,0,i.rotateMax),n.v=cn(n.v,a),n.p=Dr(n.P,n.lon,n.lat,e+i.gearHeight),n.hover&&(n.hover=!1,n.thr=0,n.spool=0,n.v=[0,0,0]),Lr(n),t.push(["land",{sink:s,kmh:n.gs*3.6,planet:n.P.name}])}function Cl(n,e,t){n.crashT=2.5,n.v=[0,0,0],n.od.state="idle",n.od.warp=0,n.od.phase=null,n.kmh=0,n.gs=0,e.push(["crash",t])}function nd(n,e){return n.crashT>0?!1:(Cl(n,[],e),!0)}function Ba(n,e){let t=e(n.lon,n.lat),i=n.P.water?Math.max(0,t):t,r=Gi(n.lon,n.lat),s=cn(n.f,r.u);s=ln(s)>.1?jt(s):r.n,n.p=Dr(n.P,n.lon,n.lat,i+900),n.f=s,n.u=r.u,n.L=r.u,Object.assign(n,{gear:!1,gearPos:0,onGround:!1,crashT:0,alpha:.04,phi:0,theta:0,skin:290,stall:!1}),n.od.state="idle",n.od.warp=0,n.od.phase=null,n.od.inlet=0,Yf(n.P)?(n.v=dn(s,150),n.thr=n.spool=.6,n.hover=!1):(n.v=[0,0,0],n.hover=!0,n.gear=!0,n.gearPos=1,n.thr=0),Lr(n)}function Il(n){let e=n.P,t=e.gm,i=qt(n.v,pi([0,0,e.rotation],n.p),1),r=ln(n.p),o=pn(i,i)/2-t/r,a=ln(pi(n.p,i)),c=Math.sqrt(Math.max(0,1+2*o*a*a/(t*t))),l=Tl(e);if(o>=0)return{ap:1/0,pe:a*a/t/(1+c)-l,e:c,escape:!0};let h=-t/(2*o);return{ap:h*(1+c)-l,pe:h*(1-c)-l,e:c,period:2*Math.PI*Math.sqrt(h*h*h/t)}}function ls(n){if(!n.target)return null;let{lon:e,lat:t}=n.target,i=Tl(n.P),r=e-n.lon,s=Math.sin((t-n.lat)/2)**2+Math.cos(n.lat)*Math.cos(t)*Math.sin(r/2)**2,o=2*i*Math.asin(Math.min(1,Math.sqrt(s))),a=Math.atan2(Math.sin(r)*Math.cos(t),Math.cos(n.lat)*Math.sin(t)-Math.sin(n.lat)*Math.cos(t)*Math.cos(r));return{dist:o,brg:a}}function Lr(n){let e=n.P,t=Xo(e,n.p);n.lon=t.lon,n.lat=t.lat,n.alt=t.alt;let i=Gi(t.lon,t.lat),r=cn(n.f,i.u);ln(r)>.001&&(n.heading=Math.atan2(pn(r,i.e),pn(r,i.n))),n.pitch=Math.asin($t(pn(n.f,i.u),-1,1));let s=pi(n.f,n.u);n.roll=Math.atan2(-pn(s,i.u),pn(n.u,i.u));let o=ln(n.v),a=Wf(e,t.alt);n.rho=a.rho,n.kmh=o*3.6,n.gs=ln(cn(n.v,i.u)),n.vs=pn(n.v,i.u),n.mach=a.a?o/a.a:0,n.q=.5*a.rho*o*o,n.vInertial=ln(qt(n.v,pi([0,0,e.rotation],n.p),1)),n.heatC=n.skin-273.15}var id=3.28084,X0=196.8504,q0=1.943844,$0=180/Math.PI,rd=(n,e,t)=>Math.min(t,Math.max(e,n)),hs={stall:{level:"warning",label:"STALL",words:["stall","stall"],gap:.3},pullUp:{level:"warning",label:"PULL UP",words:["pullUp"],gap:.2},whoopPullUp:{level:"warning",label:"PULL UP",words:["whoop","pullUp"],gap:.2},terrainAhead:{level:"warning",label:"TERRAIN AHEAD \xB7 PULL UP",words:["terrainAhead","pullUp"],gap:.3},terrain:{level:"warning",label:"TERRAIN",words:["terrain","terrain"],gap:.4},minimums:{level:"info",label:"MINIMUMS",words:["minimums"],once:!0},cautionTerrain:{level:"caution",label:"CAUTION TERRAIN",words:["cautionTerrain","cautionTerrain"],gap:7},tooLowTerrain:{level:"caution",label:"TOO LOW TERRAIN",words:["tooLowTerrain"],gap:3,ratchet:!0},callout:{level:"info",label:"",words:[],once:!0},tooLowGear:{level:"caution",label:"TOO LOW GEAR",words:["tooLowGear"],gap:3,ratchet:!0},sinkRate:{level:"caution",label:"SINK RATE",words:["sinkRate"],gap:.9},dontSink:{level:"caution",label:"DON'T SINK",words:["dontSink"],gap:2,ratchet:!0},bankAngle:{level:"caution",label:"BANK ANGLE",words:["bankAngle","bankAngle"],gap:2.5,ratchet:!0},overspeed:{level:"warning",label:"GEAR OVERSPEED",words:["overspeed"],gap:1.2},overheat:{level:"warning",label:"OVERHEAT",words:["overheat"],gap:4}},Pl=Object.keys(hs),za=Object.fromEntries(Pl.map((n,e)=>[n,e])),Ll=[2500,1e3,500,400,300,200,100,50,40,30,20,10],Y0=new Set([400,300,200,50,40,30,20,10]);function Ha(){return{t:0,busyUntil:0,speaking:null,last:{},ref:{},prevActive:new Set,raPrev:null,closure:0,m2t:0,m2hold:0,to:null,wasGround:null,air:0,armed:Object.fromEntries(Ll.map(n=>[n,!0])),pending:null,ta:null,taT:0,dur:{},alert:null}}function od(n,e,t,i){n.t+=t;let r={say:null,interrupt:!1,alert:null,shaker:!1},s=e.F,o=Math.max(0,e.agl-s.gearHeight)*id,a=!i.enabled||e.crashT>0||e.ftl.state!=="idle"||e.alt>e.P.space;if(e.onGround||a){n.wasGround=e.onGround?!0:null,e.onGround&&(n.air=0),n.raPrev=null,n.closure=0,n.m2t=0,n.pending=null,n.ta=null,n.prevActive.clear();for(let A of Ll)n.armed[A]=!0;return n.alert=null,r}n.air+=t,n.wasGround&&(n.to=e.hover?null:{max:e.alt}),n.wasGround=!1;let c=-e.vs*X0,l=e.kmh/3.6*q0,h=e.gearPos>=1,u={};o>10&&o<2450&&(c>1600+2.3*Math.max(0,o-50)?u.pullUp=c:c>964+1.685*Math.max(0,o-50)&&(u.sinkRate=c));let f=n.raPrev;if(f!=null&&t>0){let A=rd((n.raPrev-o)/t*60,-4e4,4e4);n.closure+=(A-n.closure)*Math.min(1,t/.6)}n.raPrev=o;let d=h?o>30&&o<789&&n.closure>3e3+3*(o-30):o>30&&o<(l>220?2450:1650)&&n.closure>2e3+2.47*(o-30);if(n.m2hold=d?n.m2hold+t:0,n.m2hold>.5&&!e.hover?(n.m2t+=t,n.m2t<1.8?u.terrain=n.closure:u.whoopPullUp=n.closure):n.m2t=0,n.to)if(o>1500||h&&n.air>20)n.to=null;else{n.to.max=Math.max(n.to.max,e.alt);let A=(n.to.max-e.alt)*id;o>30&&A>Math.max(20,.1*o)&&(u.dontSink=A)}!n.to&&!h&&o>30&&!e.hover&&(l<190?o<500&&e.vs<.5&&(u.tooLowGear=1e3/Math.max(o,1)):o<Math.min(1e3,500+(l-190)*500/60)&&(u.tooLowTerrain=1e3/Math.max(o,1)));for(let A of Ll)if(o>A*1.1+20&&(n.armed[A]=!0),n.armed[A]&&f!=null&&f>A&&o<=A&&e.vs<-.2){if(n.armed[A]=!1,!i.callouts||Y0.has(A)&&!h)continue;let E=`c${A}`;h&&A===300&&(E="approachingMinimums"),h&&A===200&&(E="minimums"),(!n.pending||A<n.pending.c)&&(n.pending={c:A,id:E,t:n.t})}n.pending&&n.t-n.pending.t>1.5&&(n.pending=null);let m=Math.abs(e.roll*$0);if(o<2450){let A=o<=150?10+25*rd((o-5)/145,0,1):50;m>A&&o>5&&(u.bankAngle=m)}let x=h&&e.kmh<520&&c<1800;if((n.taT-=t)<=0){n.taT=.25,n.ta=null;let A=Math.hypot(e.v[0],e.v[1],e.v[2]);if(i.groundAt&&!e.hover&&!x&&o>50&&A>30){let E=o<1e3?25:50;sd(e,A,1.5,4,35,E,i.groundAt)?sd(e,A,4,2.5,15,E,i.groundAt)||(n.ta="caution"):n.ta="warning"}}n.ta==="warning"?u.terrainAhead=1:n.ta==="caution"&&(u.cautionTerrain=1),e.stall&&(u.stall=1,r.shaker=!0),e.gearPos>0&&e.kmh>560&&(e.q==null||e.q>14e3)&&(u.overspeed=e.kmh),e.heatC>1300&&e.shield<.3&&(u.overheat=e.heatC);for(let A of n.prevActive)A in u||delete n.ref[A];n.prevActive=new Set(Object.keys(u));let g=Pl.find(A=>A in u);n.alert=g?{id:g,level:hs[g].level,label:hs[g].label}:null,r.alert=n.alert;let p=A=>{let E=hs[A];return E.ratchet&&n.ref[A]!=null&&u[A]<n.ref[A]*1.2?!1:n.last[A]==null||n.t-n.last[A]>=E.gap},y=Pl.find(A=>A in u&&p(A))||null;if(n.pending&&(!y||za.callout<za[y])&&(y="callout"),!y)return r;if(n.t<n.busyUntil){if(!(hs[y].level==="warning"&&za[y]<za[n.speaking??"callout"]&&n.speaking!==y))return r;r.interrupt=!0}let _;y==="callout"?(_=[n.pending.id],n.pending=null):(_=hs[y].words,hs[y].ratchet&&(n.ref[y]=u[y]));let R=_.reduce((A,E)=>A+(n.dur[E]??(E==="whoop"?.9:.65)),0)+.08*(_.length-1);return n.speaking=y,n.busyUntil=n.t+R,n.last[y]=n.t+R,r.say=_,r}function sd(n,e,t,i,r,s,o){let a=Xo(n.P,n.p),c=Math.cos(a.lat),l=[c*Math.cos(a.lon),c*Math.sin(a.lon),Math.sin(a.lat)],h=n.v[0]*l[0]+n.v[1]*l[1]+n.v[2]*l[2],u=[n.v[0]-l[0]*h,n.v[1]-l[1]*h,n.v[2]-l[2]*h],f=Math.hypot(u[0],u[1],u[2]),d=f>1?[u[0]/f,u[1]/f,u[2]/f]:null,m=Math.asin(Math.max(-1,Math.min(1,h/e))),x=r*Math.PI/180,g=(i-1)*9.81/e,p=Math.min(25,3e4/e),y=p/24,w=0,_=0;for(let R=y;R<=p+1e-6;R+=y){R>t&&m<x&&(m=Math.min(x,m+g*y)),w+=e*Math.cos(m)*y,_+=e*Math.sin(m)*y;let A=d?[n.p[0]+d[0]*w+l[0]*_,n.p[1]+d[1]*w+l[1]*_,n.p[2]+d[2]*w+l[2]*_]:[n.p[0]+l[0]*_,n.p[1]+l[1]*_,n.p[2]+l[2]*_],E=Xo(n.P,A),U=o(E.lon,E.lat);if(!(U==null||!isFinite(U))&&(n.P.water&&(U=Math.max(U,0)),E.alt-U<s))return!1}return!0}var Hs=180/Math.PI,Ln="#5dff9b",Dl="#ffd60a",Ul="#ff453a",qo=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2],K0=(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],Nl=n=>{let e=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/e,n[1]/e,n[2]/e]},Va=(n,e,t,i)=>[n[0]*e+t[0]*i,n[1]*e+t[1]*i,n[2]*e+t[2]*i],Ol=n=>[n.x,n.y,n.z];function ad(n){let e=n.getContext("2d"),t=0,i=0,r=1;function s(){r=Math.min(2,window.devicePixelRatio||1),t=n.clientWidth,i=n.clientHeight,n.width=Math.round(t*r),n.height=Math.round(i*r)}addEventListener("resize",s),s();let o,a,c,l,h,u;function f(L){o=Ol(L.rightWC),a=Ol(L.upWC),c=Ol(L.directionWC);let P=L.frustum.fovy||1;l=i/2/Math.tan(P/2),h=t/2,u=i/2}let d=L=>{let P=qo(L,c);return P<.05?null:[h+qo(L,o)/P*l,u-qo(L,a)/P*l]};function m(L,P=Ln,k=1.6,B){e.setLineDash(B||[]),e.beginPath(),L(),e.strokeStyle="rgba(0,0,0,.45)",e.lineWidth=k+2.2,e.stroke(),e.strokeStyle=P,e.lineWidth=k,e.stroke(),e.setLineDash([])}function x(L,P,k,B="center",V=Ln,ee=13,W=600){e.font=`${W} ${ee}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`,e.textAlign=B,e.textBaseline="middle",e.lineWidth=3,e.strokeStyle="rgba(0,0,0,.55)",e.strokeText(L,P,k),e.fillStyle=V,e.fillText(L,P,k)}function g(L,P,k){let B=Math.min(t*.11,120),V=Math.min(t*.035,34),ee={x0:t*.2,x1:t*.8,y0:i*.14,y1:i*.8};e.save(),e.beginPath(),e.rect(ee.x0,ee.y0,ee.x1-ee.x0,ee.y1-ee.y0),e.clip();for(let W=-90;W<=90;W+=5){let oe=W/Hs,N=Va(L,Math.cos(oe),P,Math.sin(oe)),z=d(N);if(!z||z[1]<ee.y0-40||z[1]>ee.y1+40||z[0]<ee.x0-200||z[0]>ee.x1+200)continue;let ie=d(Va(N,1,k,.02));if(!ie)continue;let Me=ie[0]-z[0],G=ie[1]-z[1],ae=Math.hypot(Me,G)||1;Me/=ae,G/=ae;let ue=-G,ve=Me;if(Math.abs(W)===90){m(W===90?()=>{e.arc(z[0],z[1],9,0,Math.PI*2)}:()=>{e.arc(z[0],z[1],9,0,Math.PI*2),e.moveTo(z[0]-6,z[1]-6),e.lineTo(z[0]+6,z[1]+6),e.moveTo(z[0]+6,z[1]-6),e.lineTo(z[0]-6,z[1]+6)});continue}if(W===0){let ge=Math.min(t*.28,330);m(()=>{e.moveTo(z[0]-Me*ge,z[1]-G*ge),e.lineTo(z[0]-Me*V*1.6,z[1]-G*V*1.6),e.moveTo(z[0]+Me*V*1.6,z[1]+G*V*1.6),e.lineTo(z[0]+Me*ge,z[1]+G*ge)},Ln,1.8);continue}let Z=W%10===0,le=Z?B:B*.55,pe=(W>0?1:-1)*9;if(m(()=>{for(let ge of[-1,1]){let Le=[z[0]+Me*V*ge,z[1]+G*V*ge],Ae=[z[0]+Me*(V+le)*ge,z[1]+G*(V+le)*ge];e.moveTo(Le[0],Le[1]),e.lineTo(Ae[0],Ae[1]),Z&&e.lineTo(Ae[0]+ue*pe,Ae[1]+ve*pe)}},Ln,Z?1.6:1.2,W<0?[7,5]:null),Z){let ge=String(Math.abs(W));for(let Le of[-1,1]){let Ae=z[0]+Me*(V+le+18)*Le,q=z[1]+G*(V+le+18)*Le;x(ge,Ae,q,"center",Ln,12)}}}e.restore()}function p(L,P){let[k,B]=L;m(()=>{e.moveTo(k+7,B),e.arc(k,B,7,0,Math.PI*2),e.moveTo(k-7,B),e.lineTo(k-19,B),e.moveTo(k+7,B),e.lineTo(k+19,B),e.moveTo(k,B-7),e.lineTo(k,B-14)},Ln,1.8,P?[4,3]:null)}function y(L){let[P,k]=L;m(()=>{e.moveTo(P-22,k),e.lineTo(P-12,k),e.lineTo(P-6,k+8),e.lineTo(P,k),e.lineTo(P+6,k+8),e.lineTo(P+12,k),e.lineTo(P+22,k)},Ln,1.5)}function w(L,P,k,B,V,ee){let W=Math.min(i*.2,150),oe=11,N=u;e.save(),e.beginPath(),e.rect(L-70,N-W,140,W*2),e.clip();let z=Math.floor(P/k);m(()=>{for(let ae=z-Math.ceil(W/oe)-1;ae<=z+Math.ceil(W/oe)+1;ae++){let ue=N-(ae*k-P)/k*oe,ve=ae%5===0;e.moveTo(L,ue),e.lineTo(L+B*(ve?12:6),ue)}e.moveTo(L,N-W),e.lineTo(L,N+W)},Ln,1.3);for(let ae=Math.ceil((z-W/oe)/5)*5;ae<=z+W/oe;ae+=5){let ue=N-(ae*k-P)/k*oe;Math.abs(ue-N)<16||Math.abs(ue-N)>W-8||ae*k<0||x(_(ae*k),L+B*18,ue,B<0?"right":"left",Ln,12,500)}e.restore();let ie=84,Me=26,G=B<0?L-12-ie:L+12;m(()=>{e.moveTo(G,N-Me/2),e.lineTo(G+ie,N-Me/2),e.lineTo(G+ie,N+Me/2),e.lineTo(G,N+Me/2),e.closePath(),e.moveTo(L,N),e.lineTo(L+B*12,N-5),e.moveTo(L,N),e.lineTo(L+B*12,N+5)},Ln,1.6),e.fillStyle="rgba(0,10,4,.45)",e.fillRect(G+1,N-Me/2+1,ie-2,Me-2),x(V,G+ie/2,N+1,"center",Ln,15,700),ee.forEach(([ae,ue],ve)=>x(ae,G+(B<0?ie:0),N+W+18+ve*17,B<0?"right":"left",ue||Ln,12,600))}let _=L=>L>=1e4?`${Math.round(L/1e3)}k`:String(Math.round(L));function R(L,P){let k=Math.min(t*.18,170),B=2.6;e.save(),e.beginPath(),e.rect(h-k,P-24,k*2,48),e.clip(),m(()=>{for(let ee=Math.floor((L-k/B)/5)*5;ee<=L+k/B;ee+=5){let W=h+(ee-L)*B;e.moveTo(W,P),e.lineTo(W,P-(ee%10===0?9:5))}},Ln,1.2);for(let ee=Math.floor((L-k/B)/10)*10;ee<=L+k/B;ee+=10){let W=h+(ee-L)*B;if(Math.abs(W-h)<22)continue;let oe=(ee%360+360)%360;x(oe%90===0?"NESW"[oe/90]:String(oe/10).padStart(2,"0"),W,P-19,"center",Ln,12,500)}e.restore();let V=(Math.round(L)%360+360)%360;m(()=>{e.moveTo(h,P+2),e.lineTo(h-5,P+9),e.moveTo(h,P+2),e.lineTo(h+5,P+9)},Ln,1.6),x(String(V).padStart(3,"0"),h,P+20,"center",Ln,14,700)}function A(L,P){let k=u;m(()=>{for(let oe of[-60,-45,-30,-20,-10,0,10,20,30,45,60]){let N=(90+oe)/Hs,z=oe%30===0,ie=h+Math.cos(N)*P,Me=k+Math.sin(N)*P,G=h+Math.cos(N)*(P+(z?12:7)),ae=k+Math.sin(N)*(P+(z?12:7));e.moveTo(ie,Me),e.lineTo(G,ae)}},Ln,1.2);let B=Math.max(-75,Math.min(75,L*Hs)),V=(90-B)/Hs,ee=h+Math.cos(V)*(P-2),W=k+Math.sin(V)*(P-2);m(()=>{e.moveTo(ee,W),e.lineTo(ee+Math.cos(V+2.7)*10,W+Math.sin(V+2.7)*10),e.lineTo(ee+Math.cos(V-2.7)*10,W+Math.sin(V-2.7)*10),e.closePath()},Ln,1.6)}function E(L,P,k){if((n.clientWidth!==t||n.clientHeight!==i)&&s(),e.setTransform(r,0,0,r,0,0),e.clearRect(0,0,t,i),!k.show)return;f(P);let B=k.frame||Gi(L.lon,L.lat),V=B.u,ee=Math.hypot(L.v[0],L.v[1],L.v[2]),W=ee>15?Nl(L.v):L.f,oe=Va(W,1,V,-qo(W,V));Math.hypot(oe[0],oe[1],oe[2])<.05&&(oe=Va(L.f,1,V,-qo(L.f,V))),Math.hypot(oe[0],oe[1],oe[2])<.05&&(oe=B.n),oe=Nl(oe);let N=Nl(K0(oe,V));k.warp||g(oe,V,N);let z=d(L.f);z&&y(z);let ie=d(W),Me=!1;if(ie){let Ae={x0:t*.12,x1:t*.88,y0:i*.12,y1:i*.85};(ie[0]<Ae.x0||ie[0]>Ae.x1||ie[1]<Ae.y0||ie[1]>Ae.y1)&&(Me=!0,ie=[Math.max(Ae.x0,Math.min(Ae.x1,ie[0])),Math.max(Ae.y0,Math.min(Ae.y1,ie[1]))]),(!L.onGround||ee>15)&&p(ie,Me)}A(L.roll,Math.min(i*.3,230));let G=k.space,ae=G?L.vInertial*3.6:L.kmh,ue=ae<600?10:ae<3e3?50:ae<12e3?200:ae<1e5?1e3:10**Math.floor(Math.log10(ae)-1),ve=Math.max(110,h-Math.min(t*.3,340)),Z=k.alertLevel==="warning"?Ul:null;w(ve,ae,ue,-1,k.spdText||Math.round(ae).toLocaleString("en-US"),[[L.rho>1e-6?`M ${L.mach.toFixed(2)}`:"VAC"],[`G ${L.gload.toFixed(1)}`,L.gload>8.5||L.gload<-2.5?Dl:null],[L.hover||L.onGround||G?"":`\u03B1 ${Math.round(L.aoa*Hs)}`,L.stall?Ul:null],[`THR ${Math.round(L.thr*100)}${L.thr>1?" AB":""}`,L.thr>1?Dl:null]]);let le=L.alt,pe=le<2e3?20:le<2e4?100:le<2e5?1e3:le<2e6?1e4:10**Math.floor(Math.log10(le)-1),ge=Math.min(t-110,h+Math.min(t*.3,340)),Le=Math.max(0,L.agl-(L.onGround?L.F.gearHeight:0));w(ge,le,pe,1,k.altText?k.altText:le>=1e5?`${(le/1e3).toFixed(1)}k`:Math.round(le).toLocaleString("en-US"),[[Le<1500?`R ${Math.round(Le)}`:"",Z],[`VS ${Math.round(L.vs)>=0?"+":"\u2212"}${Math.abs(Math.round(L.vs))}`,L.vs<-15&&Le<300?Ul:null],[L.gearPos>0?L.gearPos<1?"GEAR \u22EF":"GEAR":"",L.gearPos>0&&L.gearPos<1?Dl:null]]),R((L.heading*Hs%360+360)%360,k.headingY??i-150),M(k.extra,k.dt||.016)}let U=0,S=[];function M(L,P){let k=L&&L.length?1:0;if(U+=(k-U)*(1-Math.exp(-P/.18)),L&&L.length&&(S=L),U<.01)return;let B=Math.max(64,i*.13);e.save(),e.globalAlpha=Math.min(1,U*1.2),S.forEach(([V,ee,W],oe)=>{let N=B+oe*20+(1-U)*26;x(V,h,N,"center",ee||Ln,W||(oe===0?16:13),oe===0?700:600)}),e.restore()}function O(){e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,n.width,n.height)}return{draw:E,clear:O,resize:s}}var Wa="skyrush-tiles-v1",Rn={online:typeof navigator>"u"?!0:navigator.onLine!==!1,failures:0};typeof window<"u"&&(window.addEventListener("online",()=>{Rn.online=!0,Rn.failures=0}),window.addEventListener("offline",()=>{Rn.online=!1}));var Xa=()=>typeof caches<"u",cd=()=>typeof navigator<"u"&&navigator.serviceWorker&&navigator.serviceWorker.controller,Ga=0,ld=[];async function Z0(){if(Ga<8){Ga++;return}await new Promise(n=>ld.push(n)),Ga++}function j0(){Ga--;let n=ld.shift();n&&n()}async function hd(n,e){if(e&&Xa()&&!cd())try{let i=await(await caches.open(Wa)).match(n);if(i)return i.blob()}catch{}if(e&&!Rn.online)throw new Error("offline");await Z0();try{let t=await fetch(n,{mode:"cors"});if(!t.ok)throw new Error("HTTP "+t.status);if(e&&(Rn.failures=0),e&&Xa()&&!cd())try{(await caches.open(Wa)).put(n,t.clone())}catch{}return await t.blob()}catch(t){throw e&&t instanceof TypeError&&++Rn.failures>12&&Rn.online&&(Rn.online=!1,setTimeout(()=>{Rn.online=navigator.onLine!==!1,Rn.failures=0},12e3)),t}finally{j0()}}async function ud(n,e,t){if(!Xa())throw new Error("\uC774 \uD658\uACBD\uC740 \uC624\uD504\uB77C\uC778 \uC800\uC7A5\uC18C(Cache Storage)\uB97C \uC9C0\uC6D0\uD558\uC9C0 \uC54A\uC544\uC694");let i=await caches.open(Wa),r=0,s=0,o=0,a=async()=>{for(;o<n.length;){if(t&&t.aborted)return;let c=n[o++];try{if(!await i.match(c)){let l=await fetch(c,{mode:"cors"});if(!l.ok)throw new Error(l.status);await i.put(c,l)}}catch{s++}e(++r,n.length,s)}};return await Promise.all(Array.from({length:6},a)),{done:r,failed:s}}async function fd(){let n=0,e=0,t=!1;try{let i=await navigator.storage.estimate();n=i.usage||0,e=i.quota||0,t=navigator.storage.persisted?await navigator.storage.persisted():!1}catch{}return{used:n,quota:e,persisted:t}}async function dd(){Xa()&&await caches.delete(Wa)}var Wi=65,pd=85.0511*(Math.PI/180),Vs=new Map,Fl=new Set,qa;async function gd(){try{let n=await fetch("data/terrarium/index.json");Fl=new Set(await n.json())}catch{Fl=new Set}}function J0(){return qa||(qa=typeof OffscreenCanvas<"u"?new OffscreenCanvas(256,256):Object.assign(document.createElement("canvas"),{width:256,height:256}),qa)}async function Q0(n){let e=await createImageBitmap(n,{premultiplyAlpha:"none",colorSpaceConversion:"none"}),t=J0().getContext("2d",{willReadFrequently:!0});t.clearRect(0,0,256,256),t.drawImage(e,0,0),e.close&&e.close();let i=t.getImageData(0,0,256,256).data,r=new Int16Array(65536);for(let s=0,o=0;s<65536;s++,o+=4){let a=i[o]*256+i[o+1]+i[o+2]/256-32768;r[s]=Math.max(-32768,Math.min(32767,Math.round(a)))}return r}function kl(n,e,t){return bi.url.replace("{z}",n).replace("{x}",e).replace("{y}",t)}var md=8e3;function eg(n,e,t){let i=`${n}/${e}/${t}`,r=performance.now(),s=Vs.get(i);return s&&!(s.miss&&r>s.miss)?(s.used=r,s.p):(s={data:null,used:r,miss:0},s.p=(async()=>{let o=Fl.has(i);if(!o&&n>bi.maxZoom)return null;if(!o&&!Rn.online)return s.miss=performance.now()+md,null;let a=o?bi.local.replace("{z}",n).replace("{x}",e).replace("{y}",t):kl(n,e,t);try{let c=await hd(a,!o);return s.data=await Q0(c),s.data}catch{return s.miss=performance.now()+md,null}})(),Vs.set(i,s),Vs.size>360&&tg(),s.p)}function tg(){let n=[...Vs.entries()].filter(([,e])=>e.data||e.miss).sort((e,t)=>e[1].used-t[1].used);for(let e=0;e<n.length-260;e++)Vs.delete(n[e][0])}async function xd(n,e,t){for(;n>=0;n--,e>>=1,t>>=1){let i=await eg(n,e,t);if(i)return{z:n,x:e,y:t,data:i}}return null}var or=(n,e)=>(n+Math.PI)/(2*Math.PI)*256*2**e,ar=(n,e)=>{let t=Math.max(-pd,Math.min(pd,n));return(1-Math.log(Math.tan(Math.PI/4+t/2))/Math.PI)/2*256*2**e};function vd(n,e,t){let i=Math.max(0,Math.min(255,e-.5)),r=Math.max(0,Math.min(255,t-.5)),s=Math.floor(i),o=Math.floor(r),a=Math.min(255,s+1),c=Math.min(255,o+1),l=i-s,h=r-o,u=n.data,f=u[o*256+s],d=u[o*256+a],m=u[c*256+s],x=u[c*256+a];return(f*(1-l)+d*l)*(1-h)+(m*(1-l)+x*l)*h}function _d(n,e,t){let i=or(e,n.z)-n.x*256,r=ar(t,n.z)-n.y*256;return vd(n,i,r)}async function ng(n,e){let t=Math.min(e+1,bi.maxZoom),i;for(;;){let c=2**t,l=Math.floor(or(n.west,t)/256),h=Math.min(c-1,Math.floor((or(n.east,t)-1e-6)/256)),u=Math.floor(ar(n.north,t)/256),f=Math.min(c-1,Math.floor((ar(n.south,t)-1e-6)/256));if((h-l+1)*(f-u+1)<=6||t===0){i={z:t,x0:l,x1:h,y0:u,y1:f};break}t--}let r=new Map,s=[];for(let c=i.x0;c<=i.x1;c++)for(let l=i.y0;l<=i.y1;l++)s.push(xd(i.z,c,l).then(h=>r.set(`${c}/${l}`,h)));await Promise.all(s);let o=new Float32Array(Wi*Wi),a=2**i.z;for(let c=0;c<Wi;c++){let l=n.north-c/(Wi-1)*(n.north-n.south),h=Math.max(i.y0,Math.min(i.y1,Math.floor(ar(l,i.z)/256)));for(let u=0;u<Wi;u++){let f=n.west+u/(Wi-1)*(n.east-n.west),d=Math.max(i.x0,Math.min(i.x1,Math.min(a-1,Math.floor(or(f,i.z)/256)))),m=r.get(`${d}/${h}`);o[c*Wi+u]=m?Math.max(0,_d(m,f,l)):0}}return{heights:o,water:ig(n,i,r,a)}}var Si=256;function ig(n,e,t,i){let r=new Uint8Array(Si*Si),s=0,o=new Int32Array(Si),a=new Float32Array(Si);for(let c=0;c<Si;c++){let l=n.west+(c+.5)/Si*(n.east-n.west),h=or(l,e.z);o[c]=Math.max(e.x0,Math.min(e.x1,Math.min(i-1,Math.floor(h/256)))),a[c]=h}for(let c=0;c<Si;c++){let l=n.north-(c+.5)/Si*(n.north-n.south),h=ar(l,e.z),u=Math.max(e.y0,Math.min(e.y1,Math.floor(h/256)));for(let f=0;f<Si;f++){let d=t.get(`${o[f]}/${u}`);if(!d)continue;let m=2**(e.z-d.z);vd(d,a[f]/m-d.x*256,h/m-d.y*256)<0&&(r[c*Si+f]=255,s++)}}return s===0?new Uint8Array([0]):s===Si*Si?new Uint8Array([255]):r}function $o(n,e){for(let t=bi.maxZoom;t>=0;t--){let i=Math.floor(or(n,t)/256),r=Math.floor(ar(e,t)/256),s=Vs.get(`${t}/${i}/${r}`);if(s&&s.data)return Math.max(0,_d({z:t,x:i,y:r,data:s.data},n,e))}return 0}function yd(n,e,t){let i=Math.floor(or(n,t)/256),r=Math.floor(ar(e,t)/256);xd(t,i,r)}function Md(n){let e=bi.maxZoom-1;class t extends n.CustomHeightmapTerrainProvider{get hasWaterMask(){return!0}getTileDataAvailable(s,o,a){return a<=e}requestTileGeometry(s,o,a){return ng(i.tileXYToRectangle(s,o,a),a).then(({heights:c,water:l})=>new n.HeightmapTerrainData({buffer:c,width:Wi,height:Wi,waterMask:l}))}}let i=new n.GeographicTilingScheme;return new t({width:Wi,height:Wi,tilingScheme:i,credit:bi.credit,callback:()=>null})}function Bl(n,e,t,i,r){let s=[],o=t/111,a=t/(111*Math.max(.05,Math.cos(e*Math.PI/180))),c=Math.PI/180;for(let l=i;l<=r;l++){let h=Math.floor(or((n-a)*c,l)/256),u=Math.floor(or((n+a)*c,l)/256),f=Math.floor(ar((e+o)*c,l)/256),d=Math.floor(ar((e-o)*c,l)/256);for(let m=h;m<=u;m++)for(let x=f;x<=d;x++)s.push([l,(m%2**l+2**l)%2**l,x])}return s}var zl=new Set;async function bd(){try{let n=await fetch(li.local.split("{z}")[0]+"index.json");zl=new Set(await n.json())}catch{zl=new Set}}var Sd=n=>(n.errorEvent.addEventListener(()=>{}),n);function wd(n){class e extends n.UrlTemplateImageryProvider{requestImage(i,r,s,o){return zl.has(`${s}/${i}/${r}`)?super.requestImage(i,r,s,o):Promise.reject(new Error("not bundled"))}}return Sd(new e({url:li.local,maximumLevel:li.regions.at(-1).zMax,credit:li.credit}))}function Td(n,e){let t=os.find(i=>i.id===e);return!t||!t.url?null:Sd(new n.UrlTemplateImageryProvider({url:t.url,maximumLevel:t.maxZoom,credit:t.credit}))}var rg=65,Yo=n=>`data/planets/${n}/`;async function Ad(n){let e=await fetch(n);if(!e.ok)throw new Error(`${e.status} ${n}`);let t=await createImageBitmap(await e.blob(),{premultiplyAlpha:"none",colorSpaceConversion:"none"}),i=t.width,r=t.height,o=(typeof OffscreenCanvas<"u"?new OffscreenCanvas(i,r):Object.assign(document.createElement("canvas"),{width:i,height:r})).getContext("2d",{willReadFrequently:!0});o.drawImage(t,0,0),t.close&&t.close();let a=o.getImageData(0,0,i,r).data,c=new Float32Array(i*r);for(let l=0,h=0;l<c.length;l++,h+=4)c[l]=a[h]*256+a[h+1]+a[h+2]/256-32768;return{w:i,h:r,data:c}}function Ed(n,e,t,i){let{w:r,h:s,data:o}=n;e-=.5,t-=.5,t=Math.max(0,Math.min(s-1.001,t)),i||(e=Math.max(0,Math.min(r-1.001,e)));let a=Math.floor(e),c=Math.floor(t),l=e-a,h=t-c,u=i?(a%r+r)%r:a,f=i?(u+1)%r:a+1,d=c*r,m=(c+1)*r;return(o[d+u]*(1-l)+o[d+f]*l)*(1-h)+(o[m+u]*(1-l)+o[m+f]*l)*h}function Ur(n,e,t){let i=Math.imul(n,374761393)^Math.imul(e,668265263)^Math.imul(t,2246822519);return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296}function sg(n,e,t){let i=Math.floor(n),r=Math.floor(e),s=n-i,o=e-r,a=s*s*(3-2*s),c=o*o*(3-2*o),l=Ur(i,r,t),h=Ur(i+1,r,t),u=Ur(i,r+1,t),f=Ur(i+1,r+1,t);return(l*(1-a)+h*a)*(1-c)+(u*(1-a)+f*a)*c-.5}function Hl(n,e,t,i,r){let s=Math.floor(n/t),o=Math.floor(e/t),a=0;for(let c=-1;c<=1;c++)for(let l=-1;l<=1;l++){let h=s+l,u=o+c;if(Ur(h,u,r)>i)continue;let f=t*(.12+.36*Ur(h,u,r+1)**2),d=(h+.2+.6*Ur(h,u,r+2))*t,m=(u+.2+.6*Ur(h,u,r+3))*t,x=Math.hypot(n-d,e-m)/f;if(x>2)continue;let g=x<1?-.22*f*(1-x*x):0,p=.05*f*Math.exp(-(((x-1)/.28)**2));a+=g+p}return a}async function Cd(n){let e=Mn[n],t=await(await fetch(Yo(n)+"index.json")).json(),i=await Ad(Yo(n)+"dem.png"),r=await Promise.all(t.sites.map(async l=>({...l,g:await Ad(Yo(n)+`site-${l.id}.png`)}))),s=e.radii[0],o=180/Math.PI,a=n==="moon";function c(l,h,u=0){let f=l*o,d=h*o,m=t.dem,x=Ed(i,(f-m.w0)/(m.e-m.w0)*i.w,(m.n-d)/(m.n-m.s)*i.h,!0),g=0;for(let R of r){let A=f;if(A<R.w0-180?A+=360:A>R.e+180&&(A-=360),A<=R.w0||A>=R.e||d<=R.s||d>=R.n)continue;let E=Math.min(A-R.w0,R.e-A)/(R.e-R.w0),U=Math.min(d-R.s,R.n-d)/(R.n-R.s),S=Math.min(1,Math.min(E,U)/.08),M=Ed(R.g,(A-R.w0)/(R.e-R.w0)*R.g.w,(R.n-d)/(R.n-R.s)*R.g.h,!1);x=x*(1-S)+M*S,g=Math.max(g,S);break}let p=l*s*Math.cos(h),y=h*s,w=a?1:.6,_=[[1600,40*(1-g)],[600,16*(1-g*.7)],[220,6],[80,2.2],[28,.8]];for(let R=0;R<_.length;R++){let[A,E]=_[R];A<u*2.5||E===0||(x+=sg(p/A,y/A,R+7)*E*w)}return u<300&&(x+=Hl(p,y,1400,a?.35:.12,11)*(1-g*.5)),u<80&&(x+=Hl(p,y,260,a?.5:.18,23)),u<20&&(x+=Hl(p,y,45,a?.5:.15,31)),x}return{P:e,index:t,sample:c,imagery:new Set(t.imagery),sites:t.sites}}function Id(n,e,t){let i=new n.GeographicTilingScheme({ellipsoid:e}),r=e.maximumRadius,s=rg,o=s+2,a=16,c=n.TerrainProvider.getEstimatedLevelZeroGeometricErrorForAHeightmap(e,s,i.getNumberOfXTilesAtLevel(0)),l=new n.EllipsoidalOccluder(e),h=new Uint16Array((s-1)*(s-1)*6);for(let E=0,U=0;E<s-1;E++)for(let S=0;S<s-1;S++){let M=E*s+S,O=M+1,L=M+s+1,P=M+s;h[U++]=M,h[U++]=O,h[U++]=L,h[U++]=M,h[U++]=L,h[U++]=P}let u=[],f=[],d=[],m=[];for(let E=0;E<s;E++)u.push(E*s),d.push(E*s+s-1),f.push(E),m.push((s-1)*s+E);let x=new n.Cartographic,g=new n.Cartesian3,p=new n.Cartesian2,y=new n.Cartesian3,w=new n.Cartesian3,_=new n.Cartesian3;function R(E,U,S){let M=i.tileXYToRectangle(E,U,S),O=(M.east-M.west)/(s-1),L=(M.north-M.south)/(s-1),P=O*r*Math.cos((M.north+M.south)/2),k=new Float64Array(o*o),B=new Float64Array(o*o*3),V=1/0,ee=-1/0;for(let G=0;G<o;G++){let ae=Math.max(-Math.PI/2,Math.min(Math.PI/2,M.south+(G-1)*L));for(let ue=0;ue<o;ue++){let ve=M.west+(ue-1)*O,Z=t.sample(ve,ae,P),le=G*o+ue;k[le]=Z,x.longitude=ve,x.latitude=ae,x.height=Z,e.cartographicToCartesian(x,g),B[le*3]=g.x,B[le*3+1]=g.y,B[le*3+2]=g.z,G>0&&G<=s&&ue>0&&ue<=s&&(Z<V&&(V=Z),Z>ee&&(ee=Z))}}ee-V<1&&(ee=V+1);let W=s*s,oe=new Uint16Array(W*3),N=new Uint8Array(W*2),z=new Array(W);for(let G=0;G<s;G++)for(let ae=0;ae<s;ae++){let ue=G*s+ae,ve=(G+1)*o+(ae+1);oe[ue]=Math.round(ae/(s-1)*32767),oe[W+ue]=Math.round(G/(s-1)*32767),oe[2*W+ue]=Math.round((k[ve]-V)/(ee-V)*32767);let Z=ve+1,le=ve-1,pe=ve+o,ge=ve-o;y.x=B[Z*3]-B[le*3],y.y=B[Z*3+1]-B[le*3+1],y.z=B[Z*3+2]-B[le*3+2],w.x=B[pe*3]-B[ge*3],w.y=B[pe*3+1]-B[ge*3+1],w.z=B[pe*3+2]-B[ge*3+2],n.Cartesian3.cross(y,w,_),n.Cartesian3.magnitudeSquared(_)<1e-12&&e.geodeticSurfaceNormal(new n.Cartesian3(B[ve*3],B[ve*3+1],B[ve*3+2]),_),n.Cartesian3.normalize(_,_),n.AttributeCompression.octEncode(_,p),N[ue*2]=p.x,N[ue*2+1]=p.y,z[ue]=new n.Cartesian3(B[ve*3],B[ve*3+1],B[ve*3+2])}let ie=n.BoundingSphere.fromPoints(z),Me=Math.min(c/(1<<S)*4,1e3);return new n.QuantizedMeshTerrainData({quantizedVertices:oe,indices:h,encodedNormals:N,minimumHeight:V,maximumHeight:ee,boundingSphere:ie,orientedBoundingBox:n.OrientedBoundingBox.fromRectangle(M,V,ee,e),horizonOcclusionPoint:l.computeHorizonCullingPointPossiblyUnderEllipsoid(ie.center,z,V),westIndices:u,southIndices:f,eastIndices:d,northIndices:m,westSkirtHeight:Me,southSkirtHeight:Me,eastSkirtHeight:Me,northSkirtHeight:Me,childTileMask:S<a?15:0})}let A=new n.Credit(t.P.imagery.credit);return{tilingScheme:i,credit:A,errorEvent:new n.Event,hasWaterMask:!1,hasVertexNormals:!0,availability:void 0,getLevelMaximumGeometricError:E=>c/(1<<E),getTileDataAvailable:(E,U,S)=>S<=a,loadTileDataAvailability:()=>{},requestTileGeometry:(E,U,S)=>Promise.resolve(R(E,U,S))}}var Rd=n=>(n.errorEvent.addEventListener(()=>{}),n);function Pd(n,e,t){let i=t.P.imagery,r=new n.GeographicTilingScheme({ellipsoid:e}),s=t.imagery,o=0;for(let c of s)o=Math.max(o,+c.split("/")[0]);class a extends n.UrlTemplateImageryProvider{requestImage(l,h,u,f){return s.has(`${u}/${h}/${l}`)?super.requestImage(l,h,u,f):Promise.reject(new Error("not bundled"))}}return{bundled:Rd(new a({url:Yo(t.P.id)+"imagery/{z}/{y}/{x}.jpg",tilingScheme:r,maximumLevel:o,credit:i.credit})),online:()=>Rd(new n.UrlTemplateImageryProvider({url:i.url,tilingScheme:r,maximumLevel:i.maxLevel,credit:i.credit}))}}function $a(n,e,t,i=6){let r=180/2**i,s=Math.floor((90-e)/r),o=Math.floor((t+180)/r);return Yo(n)+`imagery/${i}/${s}/${o}.jpg`}var lt=(n,e,t=1)=>[n[0]+e[0]*t,n[1]+e[1]*t,n[2]+e[2]*t],Ko=n=>Math.hypot(n[0],n[1],n[2]),mi=n=>{let e=Ko(n)||1;return[n[0]/e,n[1]/e,n[2]/e]},Dd=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2],Gs=(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],Vl=(n,e)=>lt(n,e,-Dd(n,e)),hn=(n=1)=>(Math.random()*2-1)*n;function Ld(n,e,t=64){let i=document.createElement("canvas");i.width=i.height=t;let r=i.getContext("2d"),s=r.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);return s.addColorStop(0,n),s.addColorStop(.45,e),s.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=s,r.fillRect(0,0,t,t),i}function og(n,e=128){let t=document.createElement("canvas");t.width=t.height=e;let i=t.getContext("2d"),r=n*9301+49297,s=()=>(r=(r*9301+49297)%233280)/233280,o=e/2;for(let c=0;c<14;c++){let l=s()*Math.PI*2,h=Math.sqrt(s())*o*.42,u=o*(.26+s()*.2),f=o+Math.cos(l)*h,d=o+Math.sin(l)*h*.85,m=i.createRadialGradient(f-u*.3,d-u*.35,u*.1,f,d,u);m.addColorStop(0,"rgba(255,255,255,1)"),m.addColorStop(.6,"rgba(205,205,210,0.95)"),m.addColorStop(.85,"rgba(150,150,158,0.6)"),m.addColorStop(1,"rgba(120,120,128,0)"),i.fillStyle=m,i.beginPath(),i.arc(f,d,u,0,Math.PI*2),i.fill()}i.globalCompositeOperation="destination-in";let a=i.createRadialGradient(o,o,o*.55,o,o,o);return a.addColorStop(0,"rgba(0,0,0,1)"),a.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=a,i.fillRect(0,0,e,e),t}async function Ud(n,e,{load:t,groundAt:i,rhoAt:r,ell:s,gm:o}){let a=n.Cartesian3,c=re=>o/Math.max(1e10,Dd(re,re)),l=new n.Cartographic,h=re=>{let X=s.geodeticSurfaceNormal(new a(re[0],re[1],re[2]));return[X.x,X.y,X.z]},u=re=>(s.cartesianToCartographic(new a(re[0],re[1],re[2]),l),l?l.height-i(l.longitude,l.latitude):1e9),f=re=>(s.cartesianToCartographic(new a(re[0],re[1],re[2]),l),[l.longitude,l.latitude]),d=Ld("rgba(255,255,255,0.9)","rgba(255,255,255,0.35)"),m=[1,2,3,4].map(re=>og(re)),x=Ld("rgba(255,250,235,1)","rgba(255,150,40,0.6)"),g=e.primitives.add(new n.BillboardCollection({scene:e,blendOption:n.BlendOption.TRANSLUCENT})),p=[],y=[];function w(re,X,J){if(y.length>1600)return;let Ce=p.pop();Ce||(Ce=g.add({image:J.fire?x:d,sizeInMeters:!0,width:1,height:1})),Ce.image=J.fire?x:d,Ce.show=!0,y.push({b:Ce,p:re.slice(),v:X?X.slice():[0,0,0],age:0,life:J.life,s0:J.s0,s1:J.s1,col:J.col,a0:J.a0==null?1:J.a0,rise:J.rise||0,drag:J.drag==null?1.5:J.drag})}let _=new a,R=new n.Color;function A(re){for(let X=y.length-1;X>=0;X--){let J=y[X];if(J.age+=re,J.age>=J.life){J.b.show=!1,p.push(J.b),y.splice(X,1);continue}if(J.ctl){J.ctl(J);continue}let Ce=J.age/J.life,C=Math.exp(-J.drag*re);J.v=[J.v[0]*C,J.v[1]*C,J.v[2]*C],J.rise&&(J.v=lt(J.v,h(J.p),J.rise*re)),J.p=lt(J.p,J.v,re),_.x=J.p[0],_.y=J.p[1],_.z=J.p[2],J.b.position=_;let T=J.s0+(J.s1-J.s0)*(1-(1-Ce)*(1-Ce));J.b.width=T,J.b.height=T;let j=J.col;R.red=j[0],R.green=j[1],R.blue=j[2],R.alpha=J.a0*(1-Ce)*Math.min(1,J.age*12),J.b.color=R}}let E=[];function U(re,X=1){let J=h(re);for(let Ce=0;Ce<14*X;Ce++){let C=mi([hn(),hn(),hn()]);w(lt(re,C,2*X),lt(lt([0,0,0],C,hn(40)*X),J,25*X),{fire:!0,life:.7+Math.random()*.5,s0:6*X,s1:26*X,col:[1,.75+Math.random()*.2,.45],drag:3})}for(let Ce=0;Ce<18*X;Ce++){let C=mi([hn(),hn(),hn()]);w(lt(re,C,4*X),lt(lt([0,0,0],C,hn(18)*X),J,10+Math.random()*14),{life:5+Math.random()*4,s0:10*X,s1:55*X,col:[.22,.21,.2],a0:.85,rise:2.5,drag:.8})}for(let Ce=0;Ce<24*X;Ce++){let C=mi(lt([hn(),hn(),hn()],J,.8));w(re,lt([0,0,0],C,60+Math.random()*90),{fire:!0,life:.9+Math.random()*.8,s0:1.4,s1:.4,col:[1,.85,.5],drag:1.2})}E.push({type:"explode",p:re,big:X})}let S=[];function M(re){let X=h(re),J=mi(Gs(Math.abs(X[2])<.9?[0,0,1]:[1,0,0],X)),Ce=Gs(X,J),C=lt(re,X,40),T={p:C,up:X,e:J,n:Ce,t:0,stemT:0};S.push(T);for(let j=0;j<96;j++)P(T,{kind:"cap",a:Math.random()*Math.PI*2,spin:hn(.05),ph:Math.random()*Math.PI*2,rr:.35+Math.random()*.55,vz:hn(.08),sz:.45+Math.random()*.35,g:.5+Math.random()*.14});for(let j=0;j<34;j++)P(T,{kind:"stem",hf:(j+Math.random())/34,jx:hn(.35),jy:hn(.35),g:.5+Math.random()*.12});w(lt(C,X,60),[0,0,0],{fire:!0,life:2.6,s0:260,s1:620,col:[1,1,.92],drag:0,a0:1});for(let j=0;j<30;j++){let xe=mi([hn(),hn(),hn()]);w(lt(C,xe,40),lt(lt([0,0,0],xe,30+Math.random()*40),X,25),{fire:!0,life:3.5+Math.random()*2.5,s0:90,s1:360+Math.random()*120,col:[1,.62+Math.random()*.25,.28],drag:.4,rise:12})}for(let j=0;j<64;j++){let xe=j/64*Math.PI*2+hn(.04),we=[J[0]*Math.cos(xe)+Ce[0]*Math.sin(xe),J[1]*Math.cos(xe)+Ce[1]*Math.sin(xe),J[2]*Math.cos(xe)+Ce[2]*Math.sin(xe)];w(lt(re,we,120),lt([0,0,0],we,240+Math.random()*80),{life:12+Math.random()*6,s0:110,s1:420,col:[.62,.55,.47],a0:.8,drag:.13,rise:3})}E.push({type:"nuke",p:re})}let O=re=>7e3*(1-Math.exp(-re/16)),L=re=>250+1500*(1-Math.exp(-re/20));function P(re,X){if(y.length>1600)return;let J=p.pop(),Ce=m[Math.random()*m.length|0];J||(J=g.add({image:Ce,sizeInMeters:!0,width:1,height:1})),J.image=Ce,J.show=!0;let C={b:J,p:re.p.slice(),v:[0,0,0],age:0,life:70,s0:0,s1:0,col:[1,1,1],a0:1,rise:0,drag:0,...X};C.ctl=T=>B(re,T),y.push(C)}let k=(re,X,J)=>re+(X-re)*J;function B(re,X){let J=re.t,Ce=O(J),C=L(J),T=Math.max(0,1-J/7),j=Math.min(1,Math.max(0,(68-J)/18)),xe,we,me,We;if(X.kind==="cap"){X.a+=X.spin*.016;let Ue=Math.cos(X.a),De=Math.sin(X.a),Fe=[re.e[0]*Ue+re.n[0]*De,re.e[1]*Ue+re.n[1]*De,re.e[2]*Ue+re.n[2]*De];X.ph+=.004+.02*T;let Ne=X.rr*C+Math.cos(X.ph)*C*.22,Ye=Math.sin(X.ph)*C*.3+X.vz*C;xe=lt(lt(re.p,re.up,300+Ce+Ye),Fe,Ne),we=C*X.sz*(.55+.45*Math.min(1,J/3));let it=X.g,ot=Math.sin(X.ph)*.5+.5;me=[k(it+.05+ot*.12,1,T),k(it+ot*.1,.55+.25*T,T),k(it-.04+ot*.08,.25,T)],We=Math.min(1,J*3)*j*.95}else{let Ue=X.hf,De=k(150,420,Ue*Ue)+C*.08;xe=lt(lt(lt(re.p,re.up,Ue*(Ce+150)),re.e,X.jx*De),re.n,X.jy*De),we=De*2.1;let Fe=X.g;me=[k(Fe+.07,1,T*Ue),k(Fe+.02,.5,T*Ue),k(Fe-.05,.2,T*Ue)],We=Math.min(1,Math.max(0,(J-.6-(1-Ue)*1.5)*1.5))*j*.9}_.x=xe[0],_.y=xe[1],_.z=xe[2],X.b.position=_,X.b.width=we,X.b.height=we,R.red=me[0],R.green=me[1],R.blue=me[2],R.alpha=We,X.b.color=R}function V(re){for(let X=S.length-1;X>=0;X--){let J=S[X];if(J.t+=re,J.t<25)for(J.stemT-=re;J.stemT<=0;){J.stemT+=.35;let Ce=Math.random()*Math.PI*2,C=300+Math.random()*900,T=[J.e[0]*Math.cos(Ce)+J.n[0]*Math.sin(Ce),J.e[1]*Math.cos(Ce)+J.n[1]*Math.sin(Ce),J.e[2]*Math.cos(Ce)+J.n[2]*Math.sin(Ce)];w(lt(J.p,T,C),lt(lt([0,0,0],T,-25),J.up,18),{life:10,s0:160,s1:360,col:[.6,.53,.45],a0:.6,drag:.05})}J.t>70&&S.splice(X,1)}}let ee=6,W=[],oe=[];for(let re=0;re<ee;re++){let X=await t("models/missile.glb",{minimumPixelSize:10});X.show=!1,X.shadows=n.ShadowMode.DISABLED,oe.push(X)}let N=1,z=0,ie={drop:.35,burn:3.2,accel:30*9.80665,cdA_m:45e-5,life:30};function Me(re){if(z>0)return"cooldown";let X=oe.find(C=>!C.show);if(!X)return"busy";z=.45,N=-N;let J=Gs(re.u,re.f),Ce=lt(lt(re.p,J,N*2.1),re.u,-.9);return W.push({m:X,p:Ce,v:lt(re.v,re.u,-4),f:re.f.slice(),u:re.u.slice(),t:0,trailT:0}),X.show=!0,E.push({type:"launch"}),"ok"}let G=new n.Matrix4;function ae(re,X,J,Ce){let C=Gs(Ce,J);G[0]=J[0],G[1]=J[1],G[2]=J[2],G[3]=0,G[4]=C[0],G[5]=C[1],G[6]=C[2],G[7]=0,G[8]=Ce[0],G[9]=Ce[1],G[10]=Ce[2],G[11]=0,G[12]=X[0],G[13]=X[1],G[14]=X[2],G[15]=1,re.modelMatrix=G}function ue(re){z=Math.max(0,z-re);for(let X=W.length-1;X>=0;X--){let J=W[X];J.t+=re;let Ce=h(J.p),C=r(J.p),T=lt([0,0,0],Ce,-c(J.p)),j=Ko(J.v);if(J.t>ie.drop&&J.t<ie.drop+ie.burn&&(T=lt(T,J.f,ie.accel)),T=lt(T,J.v,-ie.cdA_m*C*j),J.v=lt(J.v,T,re),j>30&&J.t>ie.drop){let me=mi(J.v),We=1-Math.exp(-re*6*Math.min(1,C/.3+.05));J.f=mi(lt(J.f,lt(me,J.f,-1),We))}if(J.u=mi(Vl(J.u,J.f)),J.p=lt(J.p,J.v,re),ae(J.m,J.p,J.f,J.u),J.t>ie.drop&&J.t<ie.drop+ie.burn)for(J.trailT-=re;J.trailT<=0;){J.trailT+=.018;let me=lt(J.p,J.f,-2-Math.random()*.6);w(me,lt(J.v,J.f,-40),{fire:!0,life:.14,s0:3.2,s1:1,col:[1,.9,.7],drag:8}),w(me,lt([hn(2),hn(2),hn(2)],J.v,.02),{life:6+Math.random()*3,s0:2,s1:16,col:[.88,.88,.88],a0:.6,rise:.4,drag:2})}let we=u(J.p);(we<=.5||J.t>ie.life)&&(we<=.5&&U(J.p,1),J.m.show=!1,W.splice(X,1))}}let ve=await t("models/seat.glb",{minimumPixelSize:6}),Z=await t("models/chute.glb",{minimumPixelSize:6});for(let re of[ve,Z])re.show=!1,re.shadows=n.ShadowMode.DISABLED;let le=null;function pe(re,X){if(le)return!1;let J=re.u.slice(),Ce=X.slice(),C=lt(re.v,J,52);le={p:Ce,v:C,t:0,phase:"seat",f:mi(Vl(re.f,h(Ce))),u:J,chuteK:0,landedT:0,done:!1};for(let T=0;T<40;T++){let j=mi(lt([hn(),hn(),hn()],J,1.4));w(lt(Ce,J,.6),lt(re.v,j,18+Math.random()*25),{fire:!0,life:.8+Math.random()*.6,s0:.35,s1:.2,col:[.75,.9,1],drag:1.5})}return ve.show=!0,E.push({type:"eject"}),!0}function ge(re){if(!le)return;let X=le;X.t+=re;let J=h(X.p),Ce=r(X.p);if(X.phase==="landed")X.landedT+=re,X.landedT>4&&(X.done=!0);else{X.phase==="seat"&&X.t>1.6&&(Ko(X.v)<140||X.t>6)&&(X.phase="chute",E.push({type:"chute"}),Z.show=!0),X.phase==="chute"&&(X.chuteK=Math.min(1,X.chuteK+re/1.4));let C=X.phase==="chute"?.004+X.chuteK*.4:.004,T=Ko(X.v),j=lt([0,0,0],J,-c(X.p));X.t<.25&&(j=lt(j,X.u,14*9.80665)),j=lt(j,X.v,-C*Math.max(Ce,.02)*T),X.v=lt(X.v,j,re),X.p=lt(X.p,X.v,re),X.t<.6&&w(lt(X.p,X.u,-.6),lt(X.v,X.u,-30),{fire:X.t<.25,life:X.t<.25?.15:2.5,s0:.8,s1:X.t<.25?.3:5,col:X.t<.25?[1,.8,.5]:[.9,.9,.9],a0:.6,drag:3});let xe=X.phase==="chute"?Math.sin(X.t*1.7)*.06*X.chuteK:Math.sin(X.t*9)*.25,we=mi(lt(J,Gs(J,X.f),xe));if(X.u=mi(lt(X.u,lt(we,X.u,-1),1-Math.exp(-re*(X.phase==="chute"?2:.8)))),X.f=mi(Vl(X.f,X.u)),u(X.p)<=.05){let[me,We]=f(X.p),Ue=i(me,We),De=a.fromRadians(me,We,Ue+.05,s);X.p=[De.x,De.y,De.z],X.v=[0,0,0],X.phase="landed",E.push({type:"landed",sink:0})}}if(ae(ve,X.p,X.f,X.u),Z.show){let C=X.phase==="landed"?Math.max(.05,1-X.landedT/1.5):Math.max(.15,X.chuteK),T=X.u,j=Gs(T,X.f);G[0]=X.f[0]*C,G[1]=X.f[1]*C,G[2]=X.f[2]*C,G[3]=0,G[4]=j[0]*C,G[5]=j[1]*C,G[6]=j[2]*C,G[7]=0,G[8]=T[0],G[9]=T[1],G[10]=T[2],G[11]=0,G[12]=X.p[0],G[13]=X.p[1],G[14]=X.p[2],G[15]=1,Z.modelMatrix=G,X.phase==="landed"&&X.landedT>1.6&&(Z.show=!1)}}function Le(){le=null,ve.show=!1,Z.show=!1}function Ae(re){re<=0||(ue(re),ge(re),V(re),A(re))}function q(){return E.splice(0,E.length)}function st(){for(let re of W)re.m.show=!1;W.length=0,S.length=0;for(let re of y)re.b.show=!1,p.push(re.b);y.length=0,Le()}function qe(){for(let re of[...oe,ve,Z,g])re.isDestroyed()||e.primitives.remove(re)}return{fire:Me,eject:pe,explode:U,nuke:M,update:Ae,takeEvents:q,reset:st,destroy:qe,clearEject:Le,get pilot(){return le},get missilesInFlight(){return W.length},dbg:()=>({puffs:y.length,blasts:S.map(re=>+re.t.toFixed(1)),m:W.map(re=>({t:+re.t.toFixed(2),v:Math.round(Ko(re.v)),show:re.m.show,ready:re.m.ready,h:Math.round(u(re.p))}))}),exclude:()=>[...oe,ve,Z,g]}}var Ya=`
float sk_hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float sk_noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(sk_hash(i), sk_hash(i + vec2(1.0, 0.0)), u.x), mix(sk_hash(i + vec2(0.0, 1.0)), sk_hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float sk_fbm(vec2 p) { return 0.55 * sk_noise(p) + 0.3 * sk_noise(p * 2.13 + 7.1) + 0.15 * sk_noise(p * 4.37 + 3.3); }
`,Gl=Ya+`
void fragmentMain(FragmentInput fsInput, inout czm_modelMaterial material) {
  vec3 p = fsInput.attributes.positionMC;
  float t = clamp(-p.z, 0.0, 1.0);
  vec3 n = normalize(fsInput.attributes.normalEC);
  vec3 v = normalize(-fsInput.attributes.positionEC);
  float core = pow(abs(dot(n, v)), 2.2);
  float x = t * u_len;
  float d = pow(0.5 + 0.5 * cos(6.2831853 * x / u_cell), 8.0) * exp(-x / (u_cell * 5.0)) * step(0.15, x);
  float flick = 0.82 + 0.18 * sk_noise(vec2(x * 1.7 - u_time * 40.0, p.x * 9.0));
  float fade = 1.0 - smoothstep(u_body, 1.0, t);
  float a = u_power * fade * (0.12 + 0.88 * core) * flick + d * u_diamond * core * fade;
  vec3 col = mix(u_edge, u_core, core * (1.0 - t * 0.6)) + vec3(1.0, 0.92, 0.75) * d * u_diamond * 1.5;
  material.diffuse = col * (1.0 + 2.5 * u_power);
  material.alpha = clamp(a, 0.0, 1.0);
}
`,Nd=Ya+`
void fragmentMain(FragmentInput fsInput, inout czm_modelMaterial material) {
  vec3 p = fsInput.attributes.positionMC;
  float t = clamp((8.6 - p.z) / 20.6, 0.0, 1.0);
  vec3 n = normalize(fsInput.attributes.normalEC);
  vec3 v = normalize(-fsInput.attributes.positionEC);
  float rim = 1.0 - abs(dot(n, v));
  float ang = atan(p.y, p.x);
  float flow = sk_fbm(vec2(ang * 2.5, p.z * 0.5 + u_time * u_flow));
  float streak = sk_noise(vec2(ang * 11.0, p.z * 0.12 + u_time * u_flow * 1.6));
  float tip = exp(-t * 9.0);
  float body = rim * rim * (1.0 - smoothstep(0.35, 1.0, t));
  float a = u_int * (tip * 1.4 + body * 0.8) * (0.45 + 0.8 * flow) * (0.65 + 0.6 * streak);
  material.diffuse = mix(u_col2, u_col, clamp(tip * 1.5 + 0.2, 0.0, 1.0)) * (1.5 + 3.0 * u_int);
  material.alpha = clamp(a, 0.0, 1.0);
}
`,Od=Ya+`
void fragmentMain(FragmentInput fsInput, inout czm_modelMaterial material) {
  vec3 p = fsInput.attributes.positionMC;
  vec3 n = normalize(fsInput.attributes.normalEC);
  vec3 v = normalize(-fsInput.attributes.positionEC);
  float rim = 1.0 - abs(dot(n, v));
  float band = smoothstep(4.5, 2.5, p.z) * smoothstep(-6.5, -1.0, p.z);
  float ang = atan(p.y, p.x);
  float mist = sk_fbm(vec2(ang * 4.0, p.z * 0.9 - u_time * 2.0));
  float a = u_int * band * (0.25 + 0.75 * rim) * smoothstep(0.25, 0.75, mist);
  material.diffuse = vec3(1.0) * u_light;
  material.alpha = clamp(a, 0.0, 0.9);
}
`,Fd=`
uniform sampler2D colorTexture;
uniform sampler2D depthTexture;
in vec2 v_textureCoordinates;
uniform vec2 u_c;
uniform float u_R, u_k, u_t, u_asp, u_pt, u_jd;
float rp_ring(float r, float rr, float w) { float y = (r - rr) / w; return exp(-y * y) * y; }
bool rp_jet(vec2 uv) {
  float d = czm_readDepth(depthTexture, uv);
  if (d >= 1.0) return false;
  vec4 e = czm_windowToEyeCoordinates(uv * czm_viewport.zw, d);
  return length(e.xyz / e.w) < u_jd + 14.0;
}
void main() {
  vec2 uv = v_textureCoordinates;
  if ((u_k < 0.004 && u_pt < 0.0) || rp_jet(uv)) { out_FragColor = texture(colorTexture, uv); return; }
  vec2 d = uv - u_c; d.x *= u_asp;
  float r = length(d); vec2 n = r > 1e-5 ? d / r : vec2(0.0);
  float a = atan(d.y, d.x);
  float wob = 0.85 + 0.15 * sin(a * 5.0 + u_t * 2.2) * sin(a * 3.0 - u_t * 1.3);
  float x = (r - u_R) / (u_R * 0.5);
  float shell = exp(-x * x) * wob;
  float core = smoothstep(u_R, 0.0, r);
  float disp = shell * 0.42 * u_R - core * 0.22 * r * (1.0 - r / u_R);
  for (int i = 0; i < 3; i++) {
    float ph = fract(u_t * 0.42 + float(i) / 3.0);
    disp += rp_ring(r, u_R * 1.1 + ph * 1.25, 0.03 + 0.05 * ph) * 0.055 * (1.0 - ph) * (1.0 - ph);
  }
  disp *= u_k;
  if (u_pt >= 0.0) disp += rp_ring(r, u_R + u_pt * 1.9, 0.05 + u_pt * 0.1) * 0.12 * max(0.0, 1.0 - u_pt);
  vec2 o = n * disp; o.x /= u_asp;
  // never smear the aircraft into its surroundings
  vec2 ur = uv - o * 1.1, ug = uv - o, ub = uv - o * 0.9;
  if (rp_jet(ur)) ur = uv;
  if (rp_jet(ug)) ug = uv;
  if (rp_jet(ub)) ub = uv;
  vec3 col;
  col.r = texture(colorTexture, ur).r;
  col.g = texture(colorTexture, ug).g;
  col.b = texture(colorTexture, ub).b;
  col += vec3(0.35, 0.45, 1.0) * shell * u_k * 0.03;
  out_FragColor = vec4(col, 1.0);
}
`,kd=`
uniform sampler2D colorTexture;
uniform float u_blur;
uniform float u_grey;
uniform float u_red;
uniform float u_flash;
uniform float u_fringe;
uniform vec2 u_focus;
in vec2 v_textureCoordinates;

void main(void) {
  vec2 uv = v_textureCoordinates;
  float aspect = czm_viewport.z / czm_viewport.w;
  vec2 d = uv - u_focus;
  float r = length(vec2(d.x * aspect, d.y));
  float amt = u_blur * smoothstep(0.05, 0.75, r) * 0.07;
  vec3 col = vec3(0.0);
  float wsum = 0.0;
  for (int i = 0; i < 10; i++) {
    float k = float(i) / 9.0;
    float w = 1.0 - k * 0.6;
    col += texture(colorTexture, u_focus + d * (1.0 - amt * k)).rgb * w;
    wsum += w;
  }
  col /= wsum;
  if (u_fringe > 0.001) {
    float f = u_fringe * 0.012 * r;
    col.r = mix(col.r, texture(colorTexture, u_focus + d * (1.0 + f)).r, 0.7);
    col.b = mix(col.b, texture(colorTexture, u_focus + d * (1.0 - f)).b, 0.7);
  }
  vec2 e = (uv - 0.5) * vec2(aspect, 1.0);
  float er = length(e) / length(vec2(aspect, 1.0) * 0.5);
  float lum = dot(col, vec3(0.299, 0.587, 0.114));
  col = mix(col, vec3(lum), u_grey * 0.7);
  col *= 1.0 - smoothstep(1.05 - u_grey * 0.7, 1.35 - u_grey * 0.6, er) * min(1.0, u_grey * 1.3);
  col = mix(col, vec3(lum * 0.9, lum * 0.08, lum * 0.06) + vec3(0.12, 0.0, 0.0), u_red * 0.75);
  col = mix(col, vec3(1.0), clamp(u_flash, 0.0, 1.0));
  out_FragColor = vec4(col, 1.0);
}
`,Bd={type:"SkyrushStreak",uniforms:{color:{red:1,green:1,blue:1,alpha:.5}},source:`
czm_material czm_getMaterial(czm_materialInput materialInput) {
  czm_material m = czm_getDefaultMaterial(materialInput);
  float s = materialInput.st.s;
  float t = abs(materialInput.st.t - 0.5) * 2.0;
  m.diffuse = color.rgb;
  m.emission = color.rgb * 0.6;
  m.alpha = color.a * smoothstep(0.0, 0.25, s) * (1.0 - smoothstep(0.7, 1.0, s)) * (1.0 - t * t);
  return m;
}`},zd={type:"SkyrushBeam",uniforms:{color:{red:.37,green:.89,blue:1,alpha:.9},time:0},source:`
czm_material czm_getMaterial(czm_materialInput materialInput) {
  czm_material m = czm_getDefaultMaterial(materialInput);
  float s = materialInput.st.s;
  float t = abs(materialInput.st.t - 0.5) * 2.0;
  float pulse = 0.65 + 0.35 * sin(time * 3.0 - s * 18.0);
  m.diffuse = color.rgb;
  m.emission = color.rgb * 1.5;
  m.alpha = color.a * (1.0 - s) * (1.0 - t) * pulse;
  return m;
}`},Hd=Ya+`
void fragmentMain(FragmentInput fsInput, inout czm_modelMaterial material) {
  vec3 p = fsInput.attributes.positionMC;
  // Light-strip halo (material alpha 0.5): a soft, view-dependent glow tube.
  // Brightest where the line of sight passes through the tube's core, fading
  // to nothing at its silhouette, so the light bleeds onto the hull around it.
  if (material.alpha > 0.3 && material.alpha < 0.7) {
    vec3 V = normalize(-fsInput.attributes.positionEC);
    float ndv = abs(dot(normalize(fsInput.attributes.normalEC), V));
    float core = pow(ndv, 2.2);
    vec3 col = material.diffuse;
    material.diffuse = mix(col, vec3(1.0), 0.35 * core * core) * (0.9 + 1.6 * core);
    material.alpha = core * 0.6;
    return;
  }
  vec3 n = normalize(cross(dFdx(p), dFdy(p))); // facet normal, toward the viewer
  // Textured Meshy airframe (base colour alpha 0.99 marks it): keep its own
  // paint and PBR maps; push the painted light strips into HDR so they bloom.
  bool tex = material.alpha > 0.985 && material.alpha < 0.995;
  if (tex) {
    material.alpha = 1.0;
    float e = dot(material.emissive, vec3(0.333));
    material.emissive *= 3.2 + 2.0 * smoothstep(0.3, 0.8, e);
  }
  // Light strips themselves: an over-bright, white-hot core so tone mapping
  // renders them as emitted light rather than flat paint.
  if (!tex && dot(material.emissive, vec3(1.0)) > 0.5 && material.alpha > 0.9 && dot(material.diffuse, vec3(1.0)) > 0.25) {
    material.diffuse = mix(material.diffuse, vec3(1.0), 0.45) * 2.6;
  }
  bool skin = !tex && material.roughness > 0.12 && dot(material.emissive, vec3(1.0)) < 0.05;
  if (skin) {
    vec3 an = abs(n);
    vec2 uv = an.x > an.y && an.x > an.z ? p.zy : (an.y > an.z ? p.xz : p.xy);
    float px = max(length(fwidth(uv)), 1e-5);          // metres per pixel
    float detail = 1.0 - smoothstep(0.035, 0.11, px);
    vec2 cell = vec2(1.2, 0.75);
    vec2 g = uv / cell; g.x += floor(g.y) * 0.37;
    vec2 id = floor(g), fg = fract(g);
    vec2 e = min(fg, 1.0 - fg) * cell;                 // distance to the panel's edges, m
    float edgeD = min(e.x, e.y);
    float seam = 1.0 - smoothstep(0.006, 0.006 + px * 1.2, edgeD);
    vec2 rv = vec2(fract(uv.x / 0.11), fract(uv.y / 0.11)) - 0.5;
    float rowX = smoothstep(0.05, 0.03, abs(e.x - 0.035)), rowY = smoothstep(0.05, 0.03, abs(e.y - 0.035));
    float rivet = max(rowX * (1.0 - smoothstep(0.12, 0.2, abs(rv.y))), rowY * (1.0 - smoothstep(0.12, 0.2, abs(rv.x))));
    float h = sk_hash(id);
    float grime = sk_fbm(vec2(p.x * 1.7, p.z * 0.22)) * smoothstep(3.0, -6.0, p.z);
    float tone = 1.0 + (h - 0.5) * 0.07 - grime * 0.12;
    // Satin charcoal radar-absorbent coating: the model's light/dark scheme
    // kept as relative tone, the absolute albedo brought down to ~8\u201314 %.
    vec3 base = material.baseColor.rgb;
    if (p.z < -5.6) { // burnished titanium nozzles and hot section
      float tint = sk_fbm(vec2(atan(p.x, p.y) * 2.0, p.z * 0.9));
      vec3 ti = mix(vec3(0.56, 0.5, 0.42), vec3(0.4, 0.4, 0.55), tint); // heat-tinted titanium, straw to blue
      material.diffuse = vec3(0.0); material.specular = ti * 0.42; material.roughness = max(material.roughness, 0.42);
    } else {          // dielectric coating over the whole airframe
      material.diffuse = base * 0.16; material.specular = vec3(0.045); material.roughness = max(material.roughness, 0.4);
    }
    material.diffuse *= mix(1.0, tone * (1.0 - 0.38 * seam) * (1.0 - 0.14 * rivet), detail);
    material.roughness = clamp(material.roughness + mix(0.0, (h - 0.5) * 0.12 + grime * 0.15 + seam * 0.25, detail), 0.05, 1.0);
    material.occlusion *= 1.0 - 0.35 * seam * detail;
  }

  if (u_heat < 760.0) return;
  float face = clamp(n.z, 0.0, 1.0);
  float nose = smoothstep(1.0, 9.0, p.z);
  float edge = pow(face, 1.4);
  float k = clamp(0.42 + 0.4 * edge + 0.18 * nose * (0.5 + 0.5 * face), 0.0, 1.0);
  float T = mix(u_amb, u_heat, k);
  float x = clamp((T - 790.0) / 1500.0, 0.0, 1.0);
  vec3 c = mix(vec3(0.45, 0.025, 0.0), vec3(1.0, 0.28, 0.03), smoothstep(0.0, 0.3, x));
  c = mix(c, vec3(1.0, 0.66, 0.28), smoothstep(0.28, 0.65, x));
  c = mix(c, vec3(1.0, 0.92, 0.8), smoothstep(0.62, 1.0, x));
  float I = smoothstep(0.0, 0.08, x) * (0.04 + 2.6 * x * x * x);
  material.emissive += c * I;
  material.diffuse *= 1.0 - 0.45 * smoothstep(0.0, 0.5, x);
}
`;var ag=`
uniform sampler2D colorTexture;
uniform sampler2D depthTexture;
in vec2 v_textureCoordinates;
uniform vec3 u_up;        // geocentric up at the camera
uniform float u_h;        // camera height above the sphere radius u_R
uniform float u_R;
uniform vec3 u_off;       // camera position relative to the noise anchor (+ wind)
uniform vec3 u_sunCol;
uniform vec3 u_amb;
uniform float u_base;
uniform float u_top;
uniform float u_cover;
uniform float u_steps;
uniform float u_time;
uniform float u_logDepth;

float hash13(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float vnoise(vec3 x, float per) {
  vec3 i = floor(x), f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  vec3 a = mod(i, per), b = mod(i + 1.0, per);
  float n000 = hash13(a), n100 = hash13(vec3(b.x, a.y, a.z)), n010 = hash13(vec3(a.x, b.y, a.z)), n110 = hash13(vec3(b.x, b.y, a.z));
  float n001 = hash13(vec3(a.x, a.y, b.z)), n101 = hash13(vec3(b.x, a.y, b.z)), n011 = hash13(vec3(a.x, b.y, b.z)), n111 = hash13(b);
  return mix(mix(mix(n000, n100, f.x), mix(n010, n110, f.x), f.y), mix(mix(n001, n101, f.x), mix(n011, n111, f.x), f.y), f.z);
}
// Altitude of a point p (relative to the camera) without float cancellation.
float altOf(vec3 p) {
  float k = u_R + u_h, s = dot(p, u_up), pp = dot(p, p);
  return u_h + (2.0 * k * s + pp) / (k + sqrt(k * k + 2.0 * k * s + pp));
}
float density(vec3 p, float alt, bool cheap, float lod) {
  float hf = (alt - u_base) / (u_top - u_base);
  if (hf < 0.0 || hf > 1.0) return 0.0;
  vec3 q = u_off + p;
  // Coverage: large patches (25.6 km cells) of cloud and clear sky.
  float cov = vnoise(q / 25600.0, 16.0) * 0.65 + vnoise(q / 12800.0 + 7.0, 32.0) * 0.35;
  cov = smoothstep(1.0 - u_cover - 0.08, 1.0 - u_cover + 0.32, cov);
  if (cov < 0.01) return 0.0;
  float prof = smoothstep(0.0, 0.08, hf) * smoothstep(1.0, 0.35 + 0.35 * cov, hf);
  float n = vnoise(q / 3200.0, 128.0) * 0.6 + vnoise(q / 1600.0, 256.0) * 0.28;
  // fine detail only where a step is small enough to resolve it (no sparkle far away)
  if (!cheap && lod < 1.0) n += vnoise(q / 640.0, 640.0) * 0.12 * (1.0 - lod);
  else n += 0.06;
  float d = n * prof * cov - (0.42 - 0.12 * cov);
  // Fluffy, eroded edges near the base.
  return clamp(d * 3.2, 0.0, 1.0);
}
float hg(float c, float g) { float g2 = g * g; return (1.0 - g2) / pow(1.0 + g2 - 2.0 * g * c, 1.5) / 12.566; }

void main() {
  // View ray from the texture coordinate (independent of this stage's size)
  vec4 vp = czm_inverseProjection * vec4(v_textureCoordinates * 2.0 - 1.0, 1.0, 1.0);
  vec3 dirE = normalize(vp.xyz / vp.w);
  vec3 d = normalize((czm_inverseViewRotation * dirE));
  // Scene distance along the ray. The depth buffer is logarithmic when the
  // scene uses log depth; post-process shaders don't get that decoding, so it
  // is undone here: depth = log2(z - near + 1) / log2(far - near + 1).
  float raw = texture(depthTexture, v_textureCoordinates).r;
  float sceneT = 1e9;
  if (raw < 1.0) {
    float near = czm_currentFrustum.x, far = czm_currentFrustum.y;
    float z = u_logDepth > 0.5 ? near + exp2(raw * czm_log2FarDepthFromNearPlusOne) - 1.0
                               : (near * far) / (far - raw * (far - near));
    sceneT = z / max(1e-4, -dirE.z);
  }
  // Ray / shell intersections (camera at the origin, altitude u_h).
  float k = u_R + u_h, mu = dot(d, u_up);
  float b = k * mu;
  float cB = (u_h - u_base) * (2.0 * u_R + u_h + u_base);
  float cT = (u_h - u_top) * (2.0 * u_R + u_h + u_top);
  float dB = b * b - cB, dT = b * b - cT;
  float t0, t1;
  if (u_h < u_base) { // below: enter at the base, leave at the top
    if (dB < 0.0) { out_FragColor = vec4(0.0, 0.0, 0.0, 1.0); return; }
    t0 = -b + sqrt(dB); t1 = -b + sqrt(max(dT, 0.0));
    if (mu < 0.0) { out_FragColor = vec4(0.0, 0.0, 0.0, 1.0); return; } // looking down below the layer
  } else if (u_h < u_top) { // inside the layer
    t0 = 0.0;
    t1 = (mu < 0.0 && dB > 0.0) ? -b - sqrt(dB) : -b + sqrt(max(dT, 0.0));
  } else { // above: enter at the top, leave at the base (or the far side)
    if (dT < 0.0 || mu > 0.0) { out_FragColor = vec4(0.0, 0.0, 0.0, 1.0); return; }
    t0 = -b - sqrt(dT);
    t1 = dB > 0.0 ? -b - sqrt(dB) : -b + sqrt(dT);
  }
  t1 = min(t1, min(sceneT, t0 + 60000.0));
  if (t1 <= t0) { out_FragColor = vec4(0.0, 0.0, 0.0, 1.0); return; }
  // Steps grow with distance: ~150 m near the camera (stable detail) and a
  // few km at the far end. Interleaved gradient noise offsets the start a
  // little per pixel; the composite pass blurs that pattern away.
  vec3 sun = czm_sunDirectionWC;
  float cosA = dot(d, sun);
  float phase = mix(hg(cosA, 0.6), hg(cosA, -0.25), 0.3) * 6.0 + 0.35;
  float steps = u_steps;
  float span = t1 - t0;
  // geometric spacing: dt_i = a * g^i, sum over steps = span (capped near step)
  float g = 1.09;
  float a = max(span * (g - 1.0) / (pow(g, steps) - 1.0), min(150.0, span / steps));
  float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  float t = t0 + a * ign;
  float dt = a;
  float T = 1.0;
  vec3 col = vec3(0.0);
  for (int i = 0; i < 64; i++) {
    if (float(i) >= steps || T < 0.02 || t > t1) break;
    vec3 p = d * t;
    float alt = altOf(p);
    float den = density(p, alt, false, clamp((dt - 250.0) / 400.0, 0.0, 1.0));
    if (den > 0.001) {
      // Short march toward the sun for self-shadowing.
      float ls = 0.0;
      for (int j = 1; j <= 4; j++) {
        vec3 lp = p + sun * (float(j * j) * 90.0);
        ls += density(lp, altOf(lp), true, 1.0) * float(j * 2 - 1) * 90.0;
      }
      float sunT = exp(-ls * 0.0035);
      float powder = 1.0 - exp(-den * 6.0);
      float hf = clamp((alt - u_base) / (u_top - u_base), 0.0, 1.0);
      vec3 light = u_sunCol * sunT * phase * mix(0.7, 1.0, powder) + u_amb * mix(0.55, 1.15, hf);
      float sig = den * 0.006;
      float aa = 1.0 - exp(-sig * dt);
      col += T * aa * light;
      T *= 1.0 - aa;
    }
    t += dt;
    dt *= g;
  }
  // Aerial perspective: distant clouds fade into haze.
  float fade = exp(-max(t0, 0.0) / 90000.0);
  out_FragColor = vec4(col * fade, 1.0 - (1.0 - T) * fade);
}
`,cg=`
uniform sampler2D colorTexture;
uniform sampler2D cloudTexture;
in vec2 v_textureCoordinates;
void main() {
  vec4 c = texture(colorTexture, v_textureCoordinates);
  // soft 9-tap tent filter over the half-resolution cloud buffer
  vec2 px = 1.0 / vec2(textureSize(cloudTexture, 0));
  vec4 cl = texture(cloudTexture, v_textureCoordinates) * 0.25;
  cl += (texture(cloudTexture, v_textureCoordinates + vec2(px.x, 0.0)) + texture(cloudTexture, v_textureCoordinates - vec2(px.x, 0.0))
       + texture(cloudTexture, v_textureCoordinates + vec2(0.0, px.y)) + texture(cloudTexture, v_textureCoordinates - vec2(0.0, px.y))) * 0.125;
  cl += (texture(cloudTexture, v_textureCoordinates + px) + texture(cloudTexture, v_textureCoordinates - px)
       + texture(cloudTexture, v_textureCoordinates + vec2(px.x, -px.y)) + texture(cloudTexture, v_textureCoordinates - vec2(px.x, -px.y))) * 0.0625;
  out_FragColor = vec4(c.rgb * cl.a + cl.rgb, c.a);
}
`;function Vd(n,e){let t={up:new n.Cartesian3(0,0,1),h:0,R:6371e3,off:new n.Cartesian3,sunCol:new n.Cartesian3(1,1,1),amb:new n.Cartesian3(.5,.55,.65),base:1600,top:4200,cover:.45,steps:28,time:0},i=.5,r=new n.PostProcessStage({name:"skyrush_clouds_march",fragmentShader:ag,textureScale:i,forcePowerOfTwo:!1,pixelDatatype:n.PixelDatatype.HALF_FLOAT,uniforms:{u_up:()=>t.up,u_h:()=>t.h,u_R:()=>t.R,u_off:()=>t.off,u_sunCol:()=>t.sunCol,u_amb:()=>t.amb,u_base:()=>t.base,u_top:()=>t.top,u_cover:()=>t.cover,u_steps:()=>t.steps,u_time:()=>t.time,u_logDepth:()=>e.logarithmicDepthBuffer?1:0}}),s=new n.PostProcessStage({name:"skyrush_clouds_comp",fragmentShader:cg,uniforms:{cloudTexture:"skyrush_clouds_march"}}),o=e.postProcessStages.add(new n.PostProcessStageComposite({stages:[r,s],inputPreviousStageTexture:!1})),a=[0,0,0],c=[9,4,1],l=new n.Cartographic,h=0;function u(d,m,x){let g=x!=="low";if(o.enabled=g,!g)return;h+=d;let p=e.camera.positionWC;if(n.Cartographic.fromCartesian(p,e.globe.ellipsoid,l),!l||l.height>15e4){o.enabled=!1;return}let y=Math.hypot(p.x,p.y,p.z);t.R=y-l.height,t.h=l.height,t.up.x=p.x/y,t.up.y=p.y/y,t.up.z=p.z/y;for(let E=0;E<3;E++){let U=h*c[E]%409600,S=[p.x,p.y,p.z][E]+U;a[E]=Math.floor(S/409600)*409600,t.off[["x","y","z"][E]]=S-a[E]}t.time=h%100,t.steps=x==="high"?56:40;let w=Math.max(0,Math.min(1,(m+.06)/.1)),_=Math.max(0,Math.min(1,1-(m-.03)/.25)),R=.05+1.1*w;t.sunCol.x=R*1.05,t.sunCol.y=R*(1-.4*_),t.sunCol.z=R*(1-.72*_)+.03;let A=Math.max(0,Math.min(1,(m+.1)/.45));t.amb.x=.4*A+.012,t.amb.y=.46*A+.016,t.amb.z=.6*A+.03}function f(d){t.cover=d}return{update:u,setCover:f,stage:o}}var Ws=Math.PI/180;function lg(n,e){let t=s=>{if(!s)return NaN;let o=String(s).replace(",",".").match(/-?[\d.]+/);if(!o)return NaN;let a=parseFloat(o[0]);return/ft|'/.test(s)?a*.3048:a},i=t(n.height);if(!(i>0)){let s=t(n["building:levels"]),o=t(n["roof:levels"])||0;s>0&&(i=(s+o)*3.2+1)}if(!(i>0)){let s=e*2654435761%1e3/1e3,o=n.building;i=(o==="apartments"?42:o==="house"||o==="detached"||o==="hut"||o==="shed"||o==="garage"?6:o==="commercial"||o==="office"||o==="retail"||o==="hotel"?22:o==="industrial"||o==="warehouse"?11:o==="church"||o==="cathedral"||o==="temple"?14:o==="school"||o==="university"||o==="hospital"?16:9)*(.7+s*.6)}let r=t(n.min_height)||t(n["building:min_level"])*3.2||0;return[Math.min(i,830),Math.max(0,Math.min(r,i-1))]}function hg(n,e,t){let i=!1;for(let r=0,s=t.length-1;r<t.length;s=r++){let[o,a]=t[r],[c,l]=t[s];a>e!=l>e&&n<(c-o)*(e-a)/(l-a)+o&&(i=!i)}return i}function Gd({Cesium:n,scene:e,groundAt:t,endpoints:i,testUrl:r}){let s=new Map,o=new Map,a=0,c=!0,l=0,h=0,u=0,f=new n.PerInstanceColorAppearance({translucent:!1,closed:!0}),d=(A,E)=>`${A}/${E}`;function m(A,E){let U=(E*.01).toFixed(4),S=(A*.01).toFixed(4),M=((E+1)*.01).toFixed(4),O=((A+1)*.01).toFixed(4);return`[out:json][timeout:25];way["building"](${U},${S},${M},${O});out tags geom;`}async function x(A,E){let U=m(A,E),S=r?[r.replace("{tx}",A).replace("{ty}",E)]:i.map(P=>`${P}?data=${encodeURIComponent(U)}`),M=`https://skyrush.osm/${A}/${E}`,O=null;try{O=await caches.open("skyrush-osm");let P=await O.match(M);if(P)return await P.json()}catch{}if(!navigator.onLine)throw new Error("offline");let L;for(let P=0;P<S.length;P++){let k=S[(h+P)%S.length];try{let B=await fetch(k,{mode:"cors"});if(B.status===429||B.status===504){L=new Error("busy");continue}if(!B.ok){L=new Error(`HTTP ${B.status}`);continue}let V=await B.text(),ee=JSON.parse(V);return h=(h+P)%S.length,O&&O.put(M,new Response(V,{headers:{"content-type":"application/json"}})).catch(()=>{}),ee}catch(B){L=B}}throw L||new Error("no endpoint")}function g(A,E){let U=[],S=[];for(let M of E.elements||[]){if(M.type!=="way"||!M.geometry||M.geometry.length<4||!M.tags||M.tags["building:part"]||M.tags.building==="roof")continue;let O=M.geometry,L=0,P=0,k=[];for(let G=0;G<O.length-1;G++)k.push([O[G].lon,O[G].lat]),L+=O[G].lon,P+=O[G].lat;L/=k.length,P/=k.length;let[B,V]=lg(M.tags,M.id),ee=t(L*Ws,P*Ws);if(!Number.isFinite(ee))continue;ee-=1.5;let W=[];for(let[G,ae]of k)W.push(G,ae);try{let G=new n.PolygonGeometry({polygonHierarchy:new n.PolygonHierarchy(n.Cartesian3.fromDegreesArray(W)),height:ee+1.5+V,extrudedHeight:ee+1.5+B,vertexFormat:n.PerInstanceColorAppearance.VERTEX_FORMAT}),ae=M.id*40503%997/997*.16,ue=M.tags.building==="apartments"?[.86,.85,.82]:M.tags.building==="industrial"||M.tags.building==="warehouse"?[.7,.72,.74]:[.8,.78,.74];U.push(new n.GeometryInstance({geometry:G,attributes:{color:n.ColorGeometryInstanceAttribute.fromColor(new n.Color(ue[0]-ae,ue[1]-ae,ue[2]-ae,1))}}))}catch{continue}let oe=1/0,N=-1/0,z=1/0,ie=-1/0;for(let[G,ae]of k)oe=Math.min(oe,G),N=Math.max(N,G),z=Math.min(z,ae),ie=Math.max(ie,ae);let Me={ring:k,top:ee+1.5+B,bottom:ee+1.5+V,x0:oe,x1:N,y0:z,y1:ie};S.push(Me);for(let G=Math.floor(oe/.002);G<=Math.floor(N/.002);G++)for(let ae=Math.floor(z/.002);ae<=Math.floor(ie/.002);ae++){let ue=`${G}/${ae}`,ve=o.get(ue);ve||o.set(ue,ve=[]),ve.push(Me)}if(U.length>=3e3)break}A.list=S,u+=S.length,U.length&&(A.prim=e.primitives.add(new n.Primitive({geometryInstances:U,appearance:f,asynchronous:!0,releaseGeometryInstances:!0,shadows:n.ShadowMode.DISABLED})),A.prim.show=c)}function p(A,E){if(E.prim&&e.primitives.remove(E.prim),E.list){u-=E.list.length;let U=new Set(E.list);for(let[S,M]of o){let O=M.filter(L=>!U.has(L));O.length?o.set(S,O):o.delete(S)}}s.delete(A)}function y(A,E,U,S){l=Math.max(0,l-S);let M=A/Ws,O=E/Ws,L=Math.floor(M/.01),P=Math.floor(O/.01);for(let[B,V]of s)(Math.abs(V.tx-L)>2||Math.abs(V.ty-P)>2)&&p(B,V);if(!c||U>3e3||l>0)return;let k=[];for(let B=-1;B<=1;B++)for(let V=-1;V<=1;V++){let ee=d(L+B,P+V),W=s.get(ee);if(!W||W.state==="error"&&performance.now()>W.retryAt){let oe=(L+B+.5)*.01,N=(P+V+.5)*.01;k.push([Math.hypot((oe-M)*Math.cos(E),N-O),L+B,P+V,ee])}}k.sort((B,V)=>B[0]-V[0]);for(let[,B,V,ee]of k){if(a>=2)break;let W={tx:B,ty:V,state:"loading"};s.set(ee,W),a++,x(B,V).then(oe=>{a--,s.get(ee)===W&&(W.state="ready",g(W,oe))}).catch(oe=>{a--,W.state="error",W.retryAt=performance.now()+(oe.message==="offline"?15e3:4e4),oe.message==="busy"&&(l=20)})}}function w(A,E){if(!c||!u)return-1/0;let U=A/Ws,S=E/Ws,M=o.get(`${Math.floor(U/.002)}/${Math.floor(S/.002)}`);if(!M)return-1/0;let O=-1/0;for(let L of M)U>=L.x0&&U<=L.x1&&S>=L.y0&&S<=L.y1&&L.top>O&&hg(U,S,L.ring)&&(O=L.top);return O}function _(A){c=!!A;for(let E of s.values())E.prim&&(E.prim.show=c)}function R(){for(let[A,E]of[...s])p(A,E)}return{update:y,heightAt:w,setEnabled:_,destroy:R,stats:()=>({tiles:s.size,buildings:u,inflight:a})}}var cr=Math.PI/180,ug=9.80665,Rt=(n,e,t)=>n<e?e:n>t?t:n,Zo=(n,e,t)=>{let i=Rt((t-n)/(e-n),0,1);return i*i*(3-2*i)},us=null;function fg(n){if(!us||us.pid!==n){let e=Cd(n);us={pid:n,promise:e},e.catch(()=>{us&&us.promise===e&&(us=null)})}return us.promise}function dg(){let n=document.createElement("canvas");n.width=n.height=64;let e=n.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.45,"rgba(255,255,255,0.55)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),n}async function Wd(n,e,t="earth"){let i=window.Cesium,r=Mn[t],s=t==="earth",o=t==="moon",a=t==="mars",c=s?i.Ellipsoid.WGS84:new i.Ellipsoid(r.radii[0],r.radii[1],r.radii[2]);i.Ellipsoid.default=c,i.Ion.defaultAccessToken=void 0;let l=s?null:await fg(t),h=s?null:Pd(i,c,l),u=s?i.ImageryLayer.fromProviderAsync(i.SingleTileImageryProvider.fromUrl(as.day,{credit:as.credit})):new i.ImageryLayer(h.bundled),f=!1;if(!o&&(f=new i.SkyAtmosphere(c),a)){let b=r.air;f.atmosphereRayleighCoefficient=new i.Cartesian3(...b.rayleigh),f.atmosphereMieCoefficient=new i.Cartesian3(b.mie,b.mie,b.mie),f.atmosphereRayleighScaleHeight=b.H,f.atmosphereMieScaleHeight=b.H*.6,f.atmosphereMieAnisotropy=.75,f.atmosphereLightIntensity=30}let d=new i.CesiumWidget(n,{ellipsoid:c,baseLayer:u,terrainProvider:s?Md(i):Id(i,c,l),creditContainer:e,skyBox:i.SkyBox.createEarthSkyBox(),skyAtmosphere:f,useBrowserRecommendedResolution:!0,msaaSamples:1,shouldAnimate:!0,orderIndependentTranslucency:!1}),m=d.scene,x=m.globe;if(x.enableLighting=!0,x.depthTestAgainstTerrain=!0,x.preloadAncestors=!0,x.preloadSiblings=!0,x.loadingDescendantLimit=30,m.sun=m.sun||new i.Sun,s)x.dynamicAtmosphereLighting=!0,x.dynamicAtmosphereLightingFromSun=!0,x.showGroundAtmosphere=!0,x.showWaterEffect=!0,m.fog.enabled=!0,m.fog.density=12e-5,m.fog.minimumBrightness=.08,m.moon=m.moon||new i.Moon,m.sun.glowFactor=1.4;else if(m.moon&&(m.moon.show=!1),x.showWaterEffect=!1,x.baseColor=o?i.Color.fromCssColorString("#5b5b5b"):i.Color.fromCssColorString("#8a5a3c"),o)x.showGroundAtmosphere=!1,x.lambertDiffuseMultiplier=1.7,x.vertexShadowDarkness=.03,m.fog.enabled=!1,m.sun.glowFactor=.7;else{let b=r.air;x.showGroundAtmosphere=!0,x.dynamicAtmosphereLighting=!0,x.dynamicAtmosphereLightingFromSun=!0,x.atmosphereRayleighCoefficient=new i.Cartesian3(...b.rayleigh),x.atmosphereMieCoefficient=new i.Cartesian3(b.mie,b.mie,b.mie),x.atmosphereRayleighScaleHeight=b.H,x.atmosphereMieScaleHeight=b.H*.6,x.lambertDiffuseMultiplier=1.25,x.vertexShadowDarkness=.22,m.fog.enabled=!0,m.fog.density=7e-5,m.sun.glowFactor=.9}m.screenSpaceCameraController.enableInputs=!1,m.camera.frustum.near=.5,m.logarithmicDepthFarToNearRatio=1e13;let g=d.imageryLayers,p=null,y=null;if(s){let b=g.addImageryProvider(wd(i));b.nightAlpha=.12,g.get(0).nightAlpha=.12;let te=async(fe,Se)=>{try{let et=g.addImageryProvider(await i.SingleTileImageryProvider.fromUrl(fe));return Se(et),et}catch(et){return console.warn("optional layer skipped",fe,et),null}};await te(as.night,fe=>{fe.dayAlpha=0,fe.nightAlpha=1,fe.brightness=1.6,fe.gamma=.45}),p=await te(as.clouds,fe=>{fe.alpha=0})}let w=o?{brightness:2.4,gamma:1.25}:{brightness:1.25,gamma:1.1};s||Object.assign(g.get(0),w);function _(b){if(y&&(g.remove(y,!0),y=null),!Rn.online||b==="off")return;let te=s?Td(i,b):h.online();te&&(y=g.addImageryProvider(te,s?2:1),y.dayAlpha=1,y.nightAlpha=s?.12:1,s||Object.assign(y,w))}let R=null,A=0,E="mid",U=null,S=!0,M=()=>E==="high"?8:E==="low"?24:16;async function O(b){let te=++A;if(R&&(m.primitives.remove(R),R=null),x.show=!0,U&&U.setEnabled(S),!b||!s)return{ok:!0};if(!Rn.online)return{ok:!1,code:"offline",reason:"\uC624\uD504\uB77C\uC778\uC774\uB77C 3D \uB3C4\uC2DC\uB97C \uBD88\uB7EC\uC62C \uC218 \uC5C6\uC5B4\uC694"};try{let fe=b.startsWith("test:")?await i.Cesium3DTileset.fromUrl(b.slice(5)):await i.createGooglePhotorealistic3DTileset({key:b,onlyUsingWithGoogleGeocoder:!0},{maximumScreenSpaceError:M(),showCreditsOnScreen:!0});return te!==A||d.isDestroyed()?(fe.destroy(),{ok:!1,reason:"stale"}):(R=m.primitives.add(fe),x.show=!1,U&&U.setEnabled(!1),{ok:!0})}catch(fe){let Se=fe&&fe.statusCode,et=Se===400||Se===401||Se===403;return{ok:!1,code:et?"denied":"failed",reason:et?"Google\uC774 \uC774 \uD0A4\uB97C \uAC70\uBD80\uD588\uC5B4\uC694. Map Tiles API\uAC00 \uCF1C\uC838 \uC788\uB294\uC9C0 \uD655\uC778\uD574 \uC8FC\uC138\uC694":"3D \uB3C4\uC2DC\uB97C \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC5B4\uC694"}}}let L=(2*r.radii[0]+r.radii[2])/3,P=null,k=s?Vd(i,m):null,B=null;try{B=localStorage.getItem("skyrush.osmTest")}catch{}s&&(U=Gd({Cesium:i,scene:m,groundAt:(b,te)=>se(b,te),endpoints:Fa.endpoints,testUrl:B}));function V(b){S=!!b,U&&U.setEnabled(S&&!R)}let ee=new i.BoundingSphere(new i.Cartesian3,4e4);if(P){let b=P.update.bind(P);P.update=te=>{let fe=te.commandList.length;b(te);for(let Se=fe;Se<te.commandList.length;Se++)te.commandList[Se].boundingVolume||(te.commandList[Se].boundingVolume=ee)}}let W=[],oe=0;function N(b,te,fe,Se,et,Ge){let Ke=Ge===void 0?Math.random()*Math.PI*2:Ge+(Math.random()-.5)*1.6,Qe=Se+Math.random()*(et-Se),Pt=fe+Qe*Math.cos(Ke)/L,kt=te+Qe*Math.sin(Ke)/(L*Math.max(.1,Math.cos(fe))),St=Math.max(1600,$o(kt,Pt)+900)+Math.random()*1800;b.position=i.Cartesian3.fromRadians(kt,Pt,St,c);let at=1800+Math.random()*2600,fn=at*(.3+Math.random()*.1);b.scale=new i.Cartesian2(at,fn),b.maximumSize=new i.Cartesian3(at,fn,fn*.8),b.slice=.3+Math.random()*.25,b.brightness=.9+Math.random()*.15,b.lon=kt,b.lat=Pt}function z(b,te,fe){if(P){for(oe=b;W.length<b;){let Se=P.add({});N(Se,te,fe,3e3,32e3),W.push(Se)}W.forEach((Se,et)=>{Se.show=et<b})}}function ie(b,te){for(let fe=0;fe<oe;fe++)N(W[fe],b,te,3e3,32e3)}function Me(b,te=0,fe=0){E=b,x.maximumScreenSpaceError=b==="low"?3:b==="high"?1.33:2,x.tileCacheSize=b==="high"?420:260,d.resolutionScale=b==="low"?.75:1,d.useBrowserRecommendedResolution=b!=="high",m.highDynamicRange=b!=="low",m.msaaSamples=b==="high"?4:1,m.postProcessStages.fxaa.enabled=b!=="high",R&&(R.maximumScreenSpaceError=M()),z(0,te,fe),G=b==="low"?.5:b==="high"?1.4:1,d.shadows=b!=="low";let Se=m.shadowMap;Se&&(Se.maximumDistance=350,Se.softShadows=b==="high",Se.size=b==="high"?2048:1024,Se.darkness=.45,Se.fadingEnabled=!0)}let G=1,ae=async(b,te={})=>{let fe=await i.Model.fromGltfAsync({url:b,...te});return m.primitives.add(fe),fe},ue=i.UniformType,ve=(b,te)=>new i.CustomShader({lightingModel:i.LightingModel.UNLIT,translucencyMode:i.CustomShaderTranslucencyMode.TRANSLUCENT,uniforms:te,fragmentShaderText:b}),Z=(b,te,fe)=>new i.Cartesian3(b,te,fe),le=ve(Gl,{u_power:{type:ue.FLOAT,value:0},u_len:{type:ue.FLOAT,value:4},u_cell:{type:ue.FLOAT,value:1.2},u_diamond:{type:ue.FLOAT,value:0},u_body:{type:ue.FLOAT,value:.35},u_time:{type:ue.FLOAT,value:0},u_core:{type:ue.VEC3,value:Z(1,.8,.5)},u_edge:{type:ue.VEC3,value:Z(.4,.5,1)}}),pe=ve(Gl,{u_power:{type:ue.FLOAT,value:0},u_len:{type:ue.FLOAT,value:6},u_cell:{type:ue.FLOAT,value:1},u_diamond:{type:ue.FLOAT,value:.4},u_body:{type:ue.FLOAT,value:.25},u_time:{type:ue.FLOAT,value:0},u_core:{type:ue.VEC3,value:Z(.85,.9,1)},u_edge:{type:ue.VEC3,value:Z(.35,.55,1)}}),ge=ve(Nd,{u_int:{type:ue.FLOAT,value:0},u_time:{type:ue.FLOAT,value:0},u_flow:{type:ue.FLOAT,value:3},u_col:{type:ue.VEC3,value:Z(1,.55,.3)},u_col2:{type:ue.VEC3,value:Z(1,.3,.45)}}),Le=ve(Od,{u_int:{type:ue.FLOAT,value:0},u_time:{type:ue.FLOAT,value:0},u_light:{type:ue.FLOAT,value:1}}),Ae=new i.CustomShader({mode:i.CustomShaderMode.MODIFY_MATERIAL,uniforms:{u_heat:{type:ue.FLOAT,value:280},u_amb:{type:ue.FLOAT,value:280}},fragmentShaderText:Hd}),q=await ae("models/jet.glb",{minimumPixelSize:28,customShader:Ae}),st=await ae("models/plume.glb",{customShader:le}),qe=await ae("models/plume-center.glb",{customShader:le}),re=await ae("models/plume.glb",{customShader:pe}),X=await ae("models/shock.glb",{customShader:ge}),J=await ae("models/shock.glb",{customShader:Le}),Ce=ve(`void fragmentMain(FragmentInput fsInput, inout czm_modelMaterial material) {
    material.diffuse = vec3(0.0); material.alpha = u_a; }`,{u_a:{type:ue.FLOAT,value:0}}),C=await ae("models/jet-shadow.glb",{customShader:Ce}),T=new i.Matrix4,j=null;for(let b of[st,qe,re,X,J,C])b.show=!1,b.shadows=i.ShadowMode.DISABLED;let xe=m.primitives.add(new i.PointPrimitiveCollection),[we,me,We]=Xn.wingtip,[Ue,De,Fe]=Xn.strobe,Ne=[{p:Z(we,me,We),c:"#ff3b30",blink:!1},{p:Z(we,-me,We),c:"#34c759",blink:!1},{p:Z(Ue,De,Fe),c:"#ffffff",blink:!0},{p:Z(Ue,-De,Fe),c:"#ffffff",blink:!0}].map(b=>({...b,pt:xe.add({color:i.Color.fromCssColorString(b.c),pixelSize:5,scaleByDistance:new i.NearFarScalar(30,1.6,3e3,.6)})})),Ye=m.primitives.add(new i.BillboardCollection({scene:m})),it=dg(),ot=900,Xe=[],ft=[];for(let b=0;b<ot;b++){let te=Ye.add({image:it,show:!1,sizeInMeters:!0,width:1,height:1});Xe.push({b:te,p:new i.Cartesian3,v:new i.Cartesian3,age:0,life:1,s0:1,s1:1,a:1,fadeIn:0,color:new i.Color})}function ct(b,te,fe,Se,et,Ge,Ke,Qe,Pt,kt,St,at,fn,Kt=0){let Bt=Xe.pop();Bt&&(Bt.p.x=b,Bt.p.y=te,Bt.p.z=fe,Bt.v.x=Se,Bt.v.y=et,Bt.v.z=Ge,Bt.age=0,Bt.life=Ke,Bt.s0=Qe,Bt.s1=Pt,Bt.a=kt,Bt.fadeIn=Kt,Bt.color.red=St,Bt.color.green=at,Bt.color.blue=fn,Bt.color.alpha=0,Bt.b.show=!0,ft.push(Bt))}function Wt(b){for(let te=ft.length-1;te>=0;te--){let fe=ft[te];fe.age+=b;let Se=fe.age/fe.life;if(Se>=1){fe.b.show=!1,ft[te]=ft[ft.length-1],ft.pop(),Xe.push(fe);continue}fe.p.x+=fe.v.x*b,fe.p.y+=fe.v.y*b,fe.p.z+=fe.v.z*b,fe.b.position=fe.p,fe.b.scale=fe.s0+(fe.s1-fe.s0)*Math.sqrt(Se),fe.color.alpha=fe.a*(1-Se)*(1-Se)*(fe.fadeIn?Math.min(1,fe.age/fe.fadeIn):1),fe.b.color=fe.color}}function Q(){for(let b of ft)b.b.show=!1,Xe.push(b);ft.length=0}let He={trailL:null,trailR:null,tipL:null,tipR:null},D=m.primitives.add(new i.PolylineCollection),ce=new i.Material({fabric:Bd}),Te=140,Ie=[];for(let b=0;b<Te;b++){let te=D.add({positions:[new i.Cartesian3,new i.Cartesian3(1,0,0)],width:1.4,material:ce,show:!1});Ie.push({line:te,p:new i.Cartesian3,a:new i.Cartesian3,b:new i.Cartesian3,live:!1})}let ke=m.primitives.add(new i.PolylineCollection),pt=new i.Material({fabric:zd}),Et=ke.add({positions:[new i.Cartesian3,new i.Cartesian3(1,0,0)],width:7,material:pt,show:!1}),vt=xe.add({color:i.Color.fromCssColorString("#5fe3ff"),pixelSize:9,outlineColor:i.Color.WHITE,outlineWidth:2,show:!1}),tn="",je={time:0,flash:0,shake:0,boom:0,kick:0,blur:0,grey:0,red:0,fringe:0,focus:new i.Cartesian2(.5,.5)};m.postProcessStages.add(new i.PostProcessStage({fragmentShader:kd,uniforms:{u_blur:()=>je.blur,u_grey:()=>je.grey,u_red:()=>je.red,u_flash:()=>je.flash,u_fringe:()=>je.fringe,u_focus:()=>je.focus}}));let _t={c:new i.Cartesian2(.5,.5),R:.2,k:0,t:0,asp:1,pt:-1,jd:30,prev:"idle"};m.postProcessStages.add(new i.PostProcessStage({fragmentShader:Fd,uniforms:{u_c:()=>_t.c,u_R:()=>_t.R,u_k:()=>_t.k,u_t:()=>_t.t,u_asp:()=>_t.asp,u_pt:()=>_t.pt,u_jd:()=>_t.jd}}));let zn=new i.Cartesian2,Hn=new i.Cartesian2,mt=new i.Cartesian3;function Kn(b,te,fe){let Se=b.od.state;Se==="burst"&&_t.prev!=="burst"&&(_t.pt=0),_t.prev=Se;let et=!fe||rs==="cockpit"?0:Se==="burst"?1:Se==="charge"?.45:0;if(_t.k+=(et-_t.k)*(1-Math.exp(-te*4)),_t.t+=te,_t.pt>=0&&(_t.pt+=te)>1.2&&(_t.pt=-1),_t.k<.004&&_t.pt<0){_t.k=0;return}let Ge=m.canvas,Ke=Ge.clientWidth||1,Qe=Ge.clientHeight||1;if(!i.SceneTransforms.worldToWindowCoordinates(m,Re,zn)){_t.k=0;return}mt.x=Re.x+b.f[0]*9,mt.y=Re.y+b.f[1]*9,mt.z=Re.z+b.f[2]*9;let Pt=i.SceneTransforms.worldToWindowCoordinates(m,mt,Hn);_t.c.x=zn.x/Ke,_t.c.y=1-zn.y/Qe,_t.asp=Ke/Qe;let kt=Pt?Math.hypot(Hn.x-zn.x,Hn.y-zn.y)/Qe:.15;_t.R=Math.min(.34,Math.max(.12,kt*1.6)),_t.jd=i.Cartesian3.distance(m.camera.positionWC,Re)}let Tn=await Ud(i,m,{load:ae,ell:c,gm:r.gm,groundAt:(b,te)=>de(b,te),rhoAt:b=>{if(!r.air)return 0;let te=i.Cartographic.fromCartesian(new i.Cartesian3(b[0],b[1],b[2]),c);return te?r.air.rho0*Math.exp(-Math.max(0,te.height)/r.air.H):0}}),Xt=new i.Cartographic,_n=0,Pn={frame:-1,lon:0,lat:0,h:0},H=(b,te)=>s?$o(b,te):l.sample(b,te,2);function se(b,te){if(Xt.longitude=b,Xt.latitude=te,Xt.height=0,R){if(Pn.frame===_n&&Pn.lon===b&&Pn.lat===te)return Pn.h;let Se=R.getHeight?R.getHeight(Xt,m):void 0;return(Se===void 0||!Number.isFinite(Se))&&(Se=$o(b,te)),Object.assign(Pn,{frame:_n,lon:b,lat:te,h:Se}),Se}let fe=x.getHeight(Xt);return fe===void 0?H(b,te):fe}function de(b,te){let fe=se(b,te);if(!U||R)return fe;let Se=U.heightAt(b,te);return Se>fe?Se:fe}function Ee(b,te){if(R)return $o(b,te);Xt.longitude=b,Xt.latitude=te,Xt.height=0;let fe=x.getHeight(Xt);return fe===void 0?H(b,te):fe}function _e(b,te,fe){let Se=d.clock;if(b==="real"){Se.multiplier=1;return}Se.multiplier=0;let et=new Date,Ge=Math.floor((et-new Date(et.getUTCFullYear(),0,0))/864e5),Ke=-23.44*cr*Math.cos(2*Math.PI/365*(Ge+10)),Qe={day:45*cr,sunset:4*cr,night:-40*cr}[b]??45*cr,Pt;if(b==="day")Pt=12;else if(b==="night")Pt=23.5;else{let at=(Math.sin(Qe)-Math.sin(fe)*Math.sin(Ke))/(Math.cos(fe)*Math.cos(Ke));Pt=12+Math.acos(Rt(at,-1,1))/cr/15}let kt=Pt-te/cr/15,St=Date.UTC(et.getUTCFullYear(),et.getUTCMonth(),et.getUTCDate())+kt*36e5;Se.currentTime=i.JulianDate.fromDate(new Date(St))}let v=i.Cartesian3,I=new i.Matrix4,$=new i.Matrix4,Y=new i.Matrix4,F=new i.Matrix4,ne=new i.Matrix4,he=new i.Matrix4,Re=new v,Be=new v,Ze=new v,ye={q:null,f:null,u:null,range:32,rangeV:0,fov:60,lastV:null,shakeP:[Math.random()*9,Math.random()*9,Math.random()*9]},Ve=0,ht=0,dt=0,Tt=1,un=new i.Matrix3,Mt=new v;function Je(){let b=d.clock.currentTime,te=i.Transforms.computeIcrfToFixedMatrix(b,un)||i.Transforms.computeTemeToPseudoFixedMatrix(b,un);return i.Simon1994PlanetaryPositions.computeSunPositionInEarthInertialFrame(b,Mt),i.Matrix3.multiplyByVector(te,Mt,Mt),[Mt.x,Mt.y,Mt.z]}let Pe=b=>{let te=Math.hypot(b[0],b[1],b[2])||1;return[b[0]/te,b[1]/te,b[2]/te]},ze=(b,te)=>[b[1]*te[2]-b[2]*te[1],b[2]*te[0]-b[0]*te[2],b[0]*te[1]-b[1]*te[0]],tt=(b,te)=>b[0]*te[0]+b[1]*te[1]+b[2]*te[2],Lt=(b,te)=>{let fe=b[0]*te[0]+b[1]*te[1]+b[2]*te[2],Se=[b[0]-te[0]*fe,b[1]-te[1]*fe,b[2]-te[2]*fe],et=Math.hypot(Se[0],Se[1],Se[2]);return et>.001?[Se[0]/et,Se[1]/et,Se[2]/et]:null},It=(b,te,fe)=>{let Se=Math.cos(fe),et=Math.sin(fe),Ge=ze(te,b),Ke=b[0]*te[0]+b[1]*te[1]+b[2]*te[2];return[0,1,2].map(Qe=>b[Qe]*Se+Ge[Qe]*et+te[Qe]*Ke*(1-Se))},Qt=(b,te,fe)=>[b[0]+(te[0]-b[0])*fe,b[1]+(te[1]-b[1])*fe,b[2]+(te[2]-b[2])*fe],bt=b=>{let te=c.geodeticSurfaceNormal(new v(b[0],b[1],b[2]),Ze);return[te.x,te.y,te.z]};function gn(b,te,fe,Se){let et=ze(b.u,b.f);return[b.p[0]+b.f[0]*te+et[0]*fe+b.u[0]*Se,b.p[1]+b.f[1]*te+et[1]*fe+b.u[1]*Se,b.p[2]+b.f[2]*te+et[2]*fe+b.u[2]*Se]}let Mi=Xn.pivots,An=null,ri=Z(.001,.001,.001),Vn=i.Matrix3;function Dt(b,te,fe){let Se=An[b];if(!Se)return;let et=Mi[b],Ge=i.Matrix4.fromRotationTranslation(te||Vn.IDENTITY,Z(et[0],et[1],et[2]),new i.Matrix4);fe&&i.Matrix4.multiplyByScale(Ge,fe,Ge),Se.matrix=Ge}let Gn={gear:-1,inlet:-1};function En(b){if(!An){if(!q.ready)return;An={};for(let Se of Object.keys(Mi))try{An[Se]=q.getNode(Se)}catch{}}let te=b.gearPos;if(Math.abs(te-Gn.gear)>1e-4){Gn.gear=te;let Se=Zo(0,.25,te),et=Zo(.2,.92,te),Ge=te<.004?ri:null,Ke=(1-et)*Math.PI/2;Dt("gearN",Vn.fromRotationX(-Ke),Ge),Dt("gearL",Vn.fromRotationZ(Ke),Ge),Dt("gearR",Vn.fromRotationZ(-Ke),Ge),Dt("doorN",Vn.fromRotationZ(Se*1.45)),Dt("doorL",Vn.fromRotationZ(-Se*1.5)),Dt("doorR",Vn.fromRotationZ(Se*1.5))}let fe=b.od.inlet;if(Math.abs(fe-Gn.inlet)>1e-4){Gn.inlet=fe,Dt("cowl",Vn.fromRotationX(.24*fe)),Dt("scramGlow",null,fe<.02?ri:Z(1,fe,1));let Se=Z(.84+.32*fe,.84+.32*fe,1);Dt("nozzleL",null,Se),Dt("nozzleR",null,Se)}}function Vo(b,te){let fe=Math.max(0,b.spool),Se=b.rho,et=1-Rt(Se/.4,0,1);if(b.hover||b.engine==="VTOL")return null;if(b.engine==="FUSION"){let Qe=Rt(fe,0,1.2);return{len:5+Qe*(16-10*et),core:[.85,.88,1],edge:[.55,.4,1],power:.16+Qe*(.4-.15*et),diamond:0,cell:3,body:.02}}if(b.engine==="RAMJET")return{len:7+5*Math.sin(te*.03)**2,core:[1,.86,.62],edge:[.55,.42,1],power:.55,diamond:.7,cell:1.5,body:.35};if(b.engine==="SCRAMJET"){let Qe=Math.max(Rt(b.thrust/65e4,0,1),b.od.state==="charge"?.55:0),Pt=b.od.phase==="ignite"?.35:0;return{len:8+Qe*26+Pt*20,core:[.75+Pt*.6,.82+Pt*.5,1],edge:[.45,.3,.95],power:.15+Qe*.45+Pt,diamond:.25*Qe,cell:2.4,body:.3}}let Ge=Rt((fe-1)/.2,0,1);if(Ge>.02)return{len:4+Ge*5+et*4,core:[1,.66+.12*Ge,.3],edge:[.42,.42,1],power:.22+Ge*.4,diamond:.3+Ge*.45,cell:.95+.5*Ge+b.mach*.25,body:.3};let Ke=Rt(fe,0,1);return{len:1.5+Ke*3.5,core:[.55,.88,1],edge:[.35,.55,1],power:.04+Ke*.16,diamond:0,cell:1,body:.2}}function Go(b,te){let fe=b.agl,Se=1-Zo(900,4e3,fe),et=j?Zo(.05,.2,Tt):0,Ge=.55*Se*et*(E==="low"?1:Zo(6,30,fe));if(!s||!te||Ge<.02||!j){C.show=!1;return}let Ke=[-j[0],-j[1],-j[2]],Qe=bt(b.p),Pt=b.alt-fe,kt=b.p;for(let St=0;St<2;St++){let at=i.Cartographic.fromCartesian(new v(kt[0],kt[1],kt[2]),c);if(!at)break;if(St>0){let Wn=de(at.longitude,at.latitude);Number.isFinite(Wn)&&(Pt=Wn)}let fn=v.fromRadians(at.longitude,at.latitude,Pt,c);Qe=bt([fn.x,fn.y,fn.z]);let Kt=tt(Qe,Ke);if(Kt>-.05){C.show=!1;return}let Bt=tt(Qe,[b.p[0]-fn.x,b.p[1]-fn.y,b.p[2]-fn.z])/Kt;if(kt=[b.p[0]-Ke[0]*Bt,b.p[1]-Ke[1]*Bt,b.p[2]-Ke[2]*Bt],St===1){let Wn=Math.hypot(kt[0]-m.camera.positionWC.x,kt[1]-m.camera.positionWC.y,kt[2]-m.camera.positionWC.z),nn=Qe[0]*fn.x+Qe[1]*fn.y+Qe[2]*fn.z+.25+Wn*.0025,Cr=new i.Matrix4(1-Ke[0]*Qe[0]/Kt,-Ke[0]*Qe[1]/Kt,-Ke[0]*Qe[2]/Kt,Ke[0]*nn/Kt,-Ke[1]*Qe[0]/Kt,1-Ke[1]*Qe[1]/Kt,-Ke[1]*Qe[2]/Kt,Ke[1]*nn/Kt,-Ke[2]*Qe[0]/Kt,-Ke[2]*Qe[1]/Kt,1-Ke[2]*Qe[2]/Kt,Ke[2]*nn/Kt,0,0,0,1);i.Matrix4.multiply(Cr,I,T)}}C.modelMatrix=T,Ce.setUniform("u_a",Ge),C.show=!0}function w0(b,te,fe){_n++,je.time+=te;let Se=b.crashT<=0,et=ze(b.u,b.f);I[0]=b.f[0],I[1]=b.f[1],I[2]=b.f[2],I[3]=0,I[4]=et[0],I[5]=et[1],I[6]=et[2],I[7]=0,I[8]=b.u[0],I[9]=b.u[1],I[10]=b.u[2],I[11]=0,I[12]=b.p[0],I[13]=b.p[1],I[14]=b.p[2],I[15]=1,Re.x=b.p[0],Re.y=b.p[1],Re.z=b.p[2],q.modelMatrix=I,q.show=Se&&rs!=="cockpit",Go(b,Se),Kn(b,te,Se),Tn.update(te),U&&!R&&U.update(b.lon,b.lat,b.agl,te),En(b);for(let rt of Ne)rt.pt.position=i.Matrix4.multiplyByPoint(I,rt.p,new v),rt.pt.show=Se&&rs!=="cockpit"&&(!rt.blink||fe%1300<90);let Ge=Math.hypot(b.v[0],b.v[1],b.v[2]),Ke=Ge>.5?[b.v[0]/Ge,b.v[1]/Ge,b.v[2]/Ge]:b.f,Qe=bt(b.p),Pt=b.rho>1e-5,St=b.od.state==="burst"?1:0,at=Se?Vo(b,fe):null;if(at&&at.power>.02){let rt=at.len,zt=at.power;St&&(rt=Math.max(rt,34),zt=Math.max(zt,.7)),i.Matrix4.fromTranslation(Z(Xn.nozzle[0],0,0),$),i.Matrix4.multiply(I,$,Y),i.Matrix4.multiplyByScale(Y,Z(rt,1,1),Y),st.modelMatrix=Y;let Ht=le;Ht.setUniform("u_power",zt),Ht.setUniform("u_len",rt),Ht.setUniform("u_cell",at.cell),Ht.setUniform("u_diamond",St?.35:at.diamond),Ht.setUniform("u_body",at.body),Ht.setUniform("u_time",je.time),Ht.setUniform("u_core",St?Z(.9,.95,1):Z(...at.core)),Ht.setUniform("u_edge",St?Z(.35,.4,1):Z(...at.edge)),st.show=!0,St?(qe.modelMatrix=i.Matrix4.multiplyByScale(i.Matrix4.multiply(I,$,F),Z(rt*1.15,1,1),F),qe.show=!0):qe.show=!1}else st.show=!1,qe.show=!1;if(Se&&b.hover&&b.thrust>1e3){let rt=Rt(b.thrust/(b.F.mass*9.8*1.5),.15,1),zt=3+rt*(Pt?7:9);i.Matrix4.fromRotationTranslation(i.Matrix3.fromRotationY(-Math.PI/2),Z(...Xn.vtol),$),i.Matrix4.multiply(I,$,ne),i.Matrix4.multiplyByScale(ne,Z(zt,1.25,1),ne),re.modelMatrix=ne,pe.setUniform("u_power",(.12+rt*.35)*(Pt?1:.7)),pe.setUniform("u_len",zt),pe.setUniform("u_time",je.time),re.show=!0}else re.show=!1;let fn=b.ftl.state==="charge"||b.ftl.state==="arrive",Kt=b.ftl.state==="charge"?Rt(b.ftl.t/b.F.ftl.charge,0,1):b.ftl.state==="arrive"?1-Rt(b.ftl.t/b.F.ftl.arrive,0,1):0;Ae.setUniform("u_heat",b.skin),Ae.setUniform("u_amb",Math.min(b.skin,320));let Bt=0,Wn=0,nn=Se?Math.max(Bt,Wn,Kt):0;if(nn>.02){let rt,zt,Ht;Kt>=Math.max(Bt,Wn)?(rt=Z(.75,.85,1),zt=Z(.5,.35,1),Ht=6):Wn>Bt?(rt=Z(.6,.9,1),zt=Z(.3,.5,1),Ht=9):a?(rt=Z(1,.85,.7),zt=Z(.7,.55,1),Ht=3):(rt=Z(1,.6,.32),zt=Z(1,.32,.5),Ht=3),X.modelMatrix=I,ge.setUniform("u_int",Rt(nn,0,1)),ge.setUniform("u_time",je.time),ge.setUniform("u_flow",Ht),ge.setUniform("u_col",rt),ge.setUniform("u_col2",zt),X.show=!0}else X.show=!1;let Cr=!!(r.air&&r.air.humid),La=Rt(b.rho/.9,0,1),Da=Se&&Cr&&!b.onGround?Math.max(0,1-Math.abs(b.mach-.99)/.07)*La*(.6+.4*Rt(b.gload/4,0,1))+je.boom*La*.8:0;if(Da>.02?(i.Matrix4.multiplyByUniformScale(I,.82,he),J.modelMatrix=he,Le.setUniform("u_int",Rt(Da*.7,0,1)),Le.setUniform("u_time",je.time),J.show=!0):J.show=!1,je.boom=Math.max(0,je.boom-te/1.2),te>0&&Se){let rt=Ge*te;if(Cr&&b.alt>7600&&b.alt<14500&&b.engine!=="FUSION"&&b.spool>.25&&Ge>80&&!b.hover){let Ut=Rt(1600/Ge,1.6,9)*G;for(let Vt of[1,-1]){let ut=Vt>0?"trailL":"trailR",sn=gn(b,Xn.nozzle[0]-2,Vt*Xn.nozzle[1],Xn.nozzle[2]),Gt=He[ut],yn=Math.max(4,Math.min(40,Ge*.03));if(!Gt){He[ut]=sn;continue}let Zn=Math.hypot(sn[0]-Gt[0],sn[1]-Gt[1],sn[2]-Gt[2]),zi=Math.min(8,Math.floor(Zn/yn));for(let Hi=1;Hi<=zi;Hi++){let jn=Hi*yn/Zn;ct(Gt[0]+(sn[0]-Gt[0])*jn,Gt[1]+(sn[1]-Gt[1])*jn,Gt[2]+(sn[2]-Gt[2])*jn,0,0,0,Ut,5,24,.55,1,1,1,.25)}zi>0&&(He[ut]=Qt(Gt,sn,zi*yn/Zn)),Zn>yn*12&&(He[ut]=sn)}}else He.trailL=He.trailR=null;if(Cr&&b.gload>4.5&&b.rho>.5&&Ge>60){let Ut=Rt((b.gload-4.5)/3,0,1);for(let Vt of[1,-1]){let ut=gn(b,Xn.wingtip[0],Vt*Xn.wingtip[1],Xn.wingtip[2]),sn=Math.min(6,Math.ceil(rt/2.5));for(let Gt=0;Gt<sn;Gt++){let yn=Gt/sn*rt;ct(ut[0]-Ke[0]*yn,ut[1]-Ke[1]*yn,ut[2]-Ke[2]*yn,0,0,0,.45+.3*Ut,.5,1.6,.45*Ut,1,1,1)}}}let Ht=b.alt-b.ground,Bi=(b.hover?Rt(b.thrust/(b.F.mass*5),0,1.5):0)+(b.engine==="FUSION"&&b.vs<0?.6:0);if(Ht<90&&Bi>.1&&Math.random()<.9*G){let Ut=(1-Ht/90)*Math.min(1,Bi),Vt=r.water?Math.max(b.ground,0):b.ground,ut=o?[.62,.6,.58]:a?[.72,.46,.3]:[.68,.6,.5];for(let sn=0;sn<3;sn++){let Gt=Math.random()*Math.PI*2,yn=4+Math.random()*10,Zn=[Math.cos(Gt),Math.sin(Gt)],zi=Pe(ze([0,0,1],Qe)),Hi=ze(Qe,zi),jn=[zi[0]*Zn[0]+Hi[0]*Zn[1],zi[1]*Zn[0]+Hi[1]*Zn[1],zi[2]*Zn[0]+Hi[2]*Zn[1]],ss=T0(b.lon,b.lat,Vt+1),Ml=(o?45:18)*(.5+Math.random());ct(ss[0]+jn[0]*yn,ss[1]+jn[1]*yn,ss[2]+jn[2]*yn,jn[0]*Ml+Qe[0]*2,jn[1]*Ml+Qe[1]*2,jn[2]*Ml+Qe[2]*2,o?.9:2.2,4,o?10:22,.5*Ut,...ut)}}if(b.plasma>.25&&Math.random()<b.plasma*G)for(let Ut=0;Ut<2;Ut++){let Vt=gn(b,-2-Math.random()*6,(Math.random()-.5)*9,(Math.random()-.5)*2);ct(Vt[0],Vt[1],Vt[2],b.v[0]*.93,b.v[1]*.93,b.v[2]*.93,.5,.6,.2,1,1,.75,.45)}}Wt(te);let Wo=Pt&&Se?Rt((Ge-70)/260,0,1)*(.25+.75*Rt(b.rho/.35,0,1))*(.55+.45*(Cr?1:.4)):0;if(ce.uniforms.color.alpha=Rt(Wo*(.12+.3*Rt((Ge-150)/500,0,1)),0,.6)*Rt((Tt+.1)/.3,.06,1),Wo>.01&&Ge>20){let rt=Rt(Ge*.9,120,1600),zt=45,Ht=Pe(ze(Ke,Math.abs(tt(Qe,Ke))>.98?b.u:Qe)),Bi=ze(Ht,Ke),Ut=Rt(Ge/30,1.5,140),Vt=b.alt-b.ground;for(let ut of Ie){let sn=[ut.p.x-b.p[0],ut.p.y-b.p[1],ut.p.z-b.p[2]],Gt=tt(sn,Ke),yn=Math.hypot(tt(sn,Ht),tt(sn,Bi));if(!ut.live||Gt<-zt||Gt>rt*1.3||yn>90){let Zn=Math.random()*Math.PI*2,zi=6+Math.pow(Math.random(),.7)*70,Hi=Math.cos(Zn)*zi,jn=Math.sin(Zn)*zi;jn<-Vt+3&&(jn=-Vt+3+Math.random()*10);let ss=ut.live?rt*(.7+Math.random()*.3):-zt+Math.random()*(rt+zt);ut.p.x=b.p[0]+Ke[0]*ss+Ht[0]*Hi+Bi[0]*jn,ut.p.y=b.p[1]+Ke[1]*ss+Ht[1]*Hi+Bi[1]*jn,ut.p.z=b.p[2]+Ke[2]*ss+Ht[2]*Hi+Bi[2]*jn,ut.live=!0}ut.a.x=ut.p.x,ut.a.y=ut.p.y,ut.a.z=ut.p.z,ut.b.x=ut.p.x+Ke[0]*Ut,ut.b.y=ut.p.y+Ke[1]*Ut,ut.b.z=ut.p.z+Ke[2]*Ut,ut.line.positions=[ut.b,ut.a],ut.line.show=!0}}else for(let rt of Ie)rt.line.show=!1,rt.live=!1;if(b.target){let rt=`${b.target.lon},${b.target.lat},${s}`;if(rt!==tn){tn=rt;let zt=s?Math.max(0,Ee(b.target.lon,b.target.lat)):Math.max(Ee(b.target.lon,b.target.lat),l.sample(b.target.lon,b.target.lat,200));Et.positions=[yl(b.target.lon,b.target.lat,zt),yl(b.target.lon,b.target.lat,zt+6e3)],vt.position=yl(b.target.lon,b.target.lat,zt+4)}pt.uniforms.time=je.time,Et.show=vt.show=!0}else Et.show=vt.show=!1;let Ua=Math.max(1,b.alt-b.ground),Na=Ge/Math.max(Ua,25);je.blur+=(Rt(Na/14-.12,0,1)*.9*(Pt?1:.4)+Kt*.7-je.blur)*Math.min(1,te*4),je.grey+=(Rt((b.gload-5.5)/4,0,1)*.85-je.grey)*Math.min(1,te*(b.gload>5.5?.8:2.5)),je.red+=(Rt((-b.gload-1.5)/1.5,0,1)*.8-je.red)*Math.min(1,te*1.2),je.fringe=Kt*.8,je.flash=Math.max(0,je.flash-te*1.6),je.shake=Math.max(0,je.shake-te*1.4),je.kick=Math.max(0,je.kick-te*.9),v.fromElements(b.p[0]+Ke[0]*500,b.p[1]+Ke[1]*500,b.p[2]+Ke[2]*500,Be);let ki=m.cartesianToCanvasCoordinates(Be,new i.Cartesian2),Ir=m.canvas.clientWidth||1,Pr=m.canvas.clientHeight||1;if(ki&&Number.isFinite(ki.x)&&(je.focus.x+=(Rt(ki.x/Ir,.15,.85)-je.focus.x)*Math.min(1,te*6),je.focus.y+=(Rt(1-ki.y/Pr,.15,.85)-je.focus.y)*Math.min(1,te*6)),(dt-=te)<=0){dt=.5;let rt=Je();if(rt){let Ht=Pe([rt[0]-b.p[0],rt[1]-b.p[1],rt[2]-b.p[2]]);Tt=tt(Ht,Qe),j=Ht}let zt=E!=="low"&&Tt>-.08;m.highDynamicRange!==zt&&(m.highDynamicRange=zt)}if(k&&k.update(te,Tt,E),p&&(p.alpha=Math.min(.75,Math.max(0,(b.alt-6e4)/6e4))),v.clone(Re,ee.center),P&&(ht-=te)<0&&oe){ht=.6,P.show=b.alt<16e3;for(let rt=0;rt<oe;rt++){let zt=W[rt],Ht=(zt.lat-b.lat)*L,Bi=(zt.lon-b.lon)*L*Math.cos(b.lat);Math.hypot(Bi,Ht)>34e3&&N(zt,b.lon,b.lat,14e3,32e3,b.heading)}}R0(b,te,{V:Ge,vhat:Ke,up:Qe,air:Pt,ftlK:Kt}),s&&(Ve-=te)<0&&(Ve=.5,b.alt-b.ground<3e3&&yd(b.lon,b.lat,13))}let T0=(b,te,fe)=>{let Se=v.fromRadians(b,te,fe,c,Be);return[Se.x,Se.y,Se.z]},yl=(b,te,fe)=>v.fromRadians(b,te,fe,c,new v),Bf=(b,te)=>{let fe=Pe(ze(b,te)),Se=ze(fe,b),et=[-b[0],-b[1],-b[2]],Ge=fe[0],Ke=Se[0],Qe=et[0],Pt=fe[1],kt=Se[1],St=et[1],at=fe[2],fn=Se[2],Kt=et[2],Bt=Ge+kt+Kt,Wn;if(Bt>0){let nn=Math.sqrt(Bt+1)*2;Wn=[(fn-St)/nn,(Qe-at)/nn,(Pt-Ke)/nn,.25*nn]}else if(Ge>kt&&Ge>Kt){let nn=Math.sqrt(1+Ge-kt-Kt)*2;Wn=[.25*nn,(Ke+Pt)/nn,(Qe+at)/nn,(fn-St)/nn]}else if(kt>Kt){let nn=Math.sqrt(1+kt-Ge-Kt)*2;Wn=[(Ke+Pt)/nn,.25*nn,(St+fn)/nn,(Qe-at)/nn]}else{let nn=Math.sqrt(1+Kt-Ge-kt)*2;Wn=[(Qe+at)/nn,(St+fn)/nn,.25*nn,(Pt-Ke)/nn]}return Wn},zf=b=>{let[te,fe,Se,et]=b,Ge=[2*(te*fe-et*Se),1-2*(te*te+Se*Se),2*(fe*Se+et*te)],Ke=[2*(te*Se+et*fe),2*(fe*Se-et*te),1-2*(te*te+fe*fe)];return{f:[-Ke[0],-Ke[1],-Ke[2]],u:Ge}},A0=(b,te,fe)=>{let Se=b[0]*te[0]+b[1]*te[1]+b[2]*te[2]+b[3]*te[3],et=Se<0?-1:1,Ge=[0,1,2,3].map(Qe=>b[Qe]+(te[Qe]*et-b[Qe])*fe),Ke=Math.hypot(Ge[0],Ge[1],Ge[2],Ge[3])||1;return Ge.map(Qe=>Qe/Ke)},on={yaw:0,pitch:0,held:!1,idle:0},rs="chase",Hf=!1;function E0(b,te){let fe=bt(b.p);ye.pf||(ye.pf=b.f.slice()),ye.pf=Pe(Qt(ye.pf,b.f,1-Math.exp(-te*.8)));let Se=ye.pf;on.yaw&&(Se=It(Se,fe,-on.yaw));let et=b.phase==="landed"?9:15,Ge=[b.p[0]-Se[0]*et+fe[0]*(3+on.pitch*10),b.p[1]-Se[1]*et+fe[1]*(3+on.pitch*10),b.p[2]-Se[2]*et+fe[2]*(3+on.pitch*10)],Ke=[b.p[0]+fe[0]*(b.phase==="chute"?3:1),b.p[1]+fe[1]*(b.phase==="chute"?3:1),b.p[2]+fe[2]*(b.phase==="chute"?3:1)],Qe=i.Cartographic.fromCartesian(new v(Ge[0],Ge[1],Ge[2]),c);if(Qe){let St=Ee(Qe.longitude,Qe.latitude)+1.5;if(Qe.height<St){let at=v.fromRadians(Qe.longitude,Qe.latitude,St,c);Ge[0]=at.x,Ge[1]=at.y,Ge[2]=at.z}}let Pt=Pe([Ke[0]-Ge[0],Ke[1]-Ge[1],Ke[2]-Ge[2]]),kt=Lt(fe,Pt)||fe;m.camera.frustum.near=.2,m.camera.setView({destination:new v(Ge[0],Ge[1],Ge[2]),orientation:{direction:new v(Pt[0],Pt[1],Pt[2]),up:new v(kt[0],kt[1],kt[2])}}),ye.fov+=(60-ye.fov)*Math.min(1,te*3),m.camera.frustum.fov=ye.fov*cr}function R0(b,te,fe){if(Tn.pilot){E0(Tn.pilot,te),ye.q=null;return}ye.pf=null;let{V:Se,vhat:et,up:Ge,air:Ke}=fe,Qe=b.od,Pt=!Ke||b.alt>r.space,kt=rs==="cockpit";if(on.held)on.idle=0;else if(on.idle+=te,on.idle>.8){let Ut=1-Math.exp(-te*3);on.yaw-=on.yaw*Ut,on.pitch-=on.pitch*Ut}let St,at;if(kt)St=b.f,at=b.u,ye.q=null,ye.hf=null;else if(Hf&&!Pt&&!b.onGround){let Vt=!b.hover&&Ke&&Se>40?Pe(Qt(b.f,et,.45)):b.f;if(!ye.hf){if(ye.q){let Gt=zf(ye.q);ye.hf=Gt.f,ye.hu=Gt.u}else ye.hf=Vt,ye.hu=Lt(b.u,Vt)||Lt(Ge,Vt)||[0,0,1];ye.rollDir=1}ye.hf=Pe(Qt(ye.hf,Vt,1-Math.exp(-te*5)));let ut=Lt(ye.hu,ye.hf)||Lt(Ge,ye.hf)||[0,0,1],sn=Math.abs(tt(ye.hf,Ge));if(sn<.97){let Gt=Lt(Ge,ye.hf),yn=Math.atan2(tt(ze(ut,Gt),ye.hf),tt(ut,Gt));Math.abs(yn)>2.9?yn=Math.abs(yn)*ye.rollDir:Math.abs(yn)>.05&&(ye.rollDir=Math.sign(yn));let Zn=1-Math.exp(-te*3*Rt((.97-sn)/.15,.15,1));ut=Pe(It(ut,ye.hf,Rt(yn*Zn,-2.1*te,2.1*te)))}ye.hu=ut,St=ye.hf,at=ut,ye.q=Bf(St,at)}else{ye.hf=null;let Vt=!b.hover&&!b.onGround&&Ke&&Se>40?Pe(Qt(b.f,et,.45)):b.f,ut=(b.onGround?.9:Pt?.5:.6)*Rt(tt(b.u,Ge)*1.25,0,1),sn=Lt(Qt(b.u,Ge,ut),Vt)||Lt(b.u,Vt)||Lt(Ge,Vt)||[0,0,1],Gt=Bf(Vt,sn);ye.q||(ye.q=Gt),ye.q=A0(ye.q,Gt,1-Math.exp(-te*(b.onGround?8:5))),{f:St,u:at}=zf(ye.q)}if(on.yaw||on.pitch){let Ut=Pe(ze(St,at));St=It(St,at,-on.yaw);let Vt=It(Ut,at,-on.yaw);St=It(St,Vt,on.pitch),at=It(at,Vt,on.pitch)}ye.f=St,ye.u=at;let fn=0;if(ye.lastV&&te>0){let Ut=[(b.v[0]-ye.lastV[0])/te,(b.v[1]-ye.lastV[1])/te,(b.v[2]-ye.lastV[2])/te];fn=tt(Ut,b.f)/ug}ye.lastV=b.v.slice();let Kt=30+Rt(fn*.9,-3,12)+(b.onGround?-4:0);if(te>0){let ut=25*(Kt-ye.range)-8*ye.rangeV;ye.rangeV+=ut*te,ye.range+=ye.rangeV*te}let Bt=Rt(ye.range,18,60),Wn=Bt*.17+Rt(b.gload-1,-2,8)*.25,nn=Ke?Math.max(0,1-Math.abs(b.mach-1)/.09)*Rt(b.q/25e3,0,1)*.5:0,Cr=b.stall?.35:0,La=b.onGround?Rt(b.gs/120,0,.25):0,Da=Qe.state==="burst"?.25:Qe.state==="charge"?.1:0,Wo=Math.min(2.2,je.shake*1.2+nn+Cr+La+Da+fe.ftlK*.6)*(kt?.25:1),Ua=je.time,Na=(Ut,Vt)=>Math.sin(Ua*Vt+ye.shakeP[Ut])*.6+Math.sin(Ua*Vt*2.37+ye.shakeP[Ut]*1.7)*.4,ki=Na(0,23)*Wo*.35,Ir=Na(1,29)*Wo*.35,Pr=Pe(ze(St,at)),rt,zt,Ht;if(kt){let Ut=Xn.eye;rt=gn(b,Ut[0],Ut[1],Ut[2]),rt=[rt[0]+Pr[0]*ki*.05+at[0]*Ir*.05,rt[1]+Pr[1]*ki*.05+at[1]*Ir*.05,rt[2]+Pr[2]*ki*.05+at[2]*Ir*.05],zt=St,Ht=at}else{rt=[b.p[0]-St[0]*Bt+at[0]*(Wn+Ir)+Pr[0]*ki,b.p[1]-St[1]*Bt+at[1]*(Wn+Ir)+Pr[1]*ki,b.p[2]-St[2]*Bt+at[2]*(Wn+Ir)+Pr[2]*ki];let Ut=i.Cartographic.fromCartesian(new v(rt[0],rt[1],rt[2]),c);if(Ut){let ut=Ee(Ut.longitude,Ut.latitude),sn=(r.water?Math.max(ut,0):ut)+2.5;if(Ut.height<sn){let Gt=v.fromRadians(Ut.longitude,Ut.latitude,sn,c);rt[0]=Gt.x,rt[1]=Gt.y,rt[2]=Gt.z}}let Vt=[b.p[0]+St[0]*22+at[0]*1.5,b.p[1]+St[1]*22+at[1]*1.5,b.p[2]+St[2]*22+at[2]*1.5];zt=Pe([Vt[0]-rt[0],Vt[1]-rt[1],Vt[2]-rt[2]]),Ht=Lt(at,zt)||at}m.camera.frustum.near=kt?.05:.5,m.camera.setView({destination:new v(rt[0],rt[1],rt[2]),orientation:{direction:new v(zt[0],zt[1],zt[2]),up:new v(Ht[0],Ht[1],Ht[2])}});let Bi=(kt?68:58)+Rt(Math.log10(Math.max(1,Se/100))*6,0,10)+je.kick*8+fe.ftlK*18;ye.fov+=(Bi-ye.fov)*Math.min(1,te*3),m.camera.frustum.fov=ye.fov*cr}function C0(b){rs=b,ye.q=null,ye.hf=null}function I0(b){Hf=!!b,ye.hf=null}function P0(b,te,fe=!0){on.held=fe;let Se=rs==="cockpit"?[2.6,1.3]:[Math.PI,1.2];on.yaw=Rt(on.yaw+b,-Se[0],Se[0]),on.pitch=Rt(on.pitch+te,-Se[1],Se[1])}function L0(){ye.q=null,ye.hf=null,ye.f=null,ye.u=null,on.yaw=on.pitch=0,ye.lastV=null,ye.range=32,ye.rangeV=0,Q();for(let b of Ie)b.live=!1;He.trailL=He.trailR=null}function D0(){A++;try{Tn.destroy()}catch(b){console.warn(b)}U&&U.destroy();try{d.destroy()}catch(b){console.warn(b)}}return{Cesium:i,widget:d,scene:m,fx:je,pid:t,update:w0,groundAt:de,weapons:Tn,eyePoint:b=>gn(b,Xn.eye[0],Xn.eye[1],Xn.eye[2]),setBuildings:V,buildingStats:()=>U?U.stats():null,dbgShadow:()=>({show:C.show,p:i.Matrix4.getTranslation(T,new v)}),daylight:()=>Tt,setView:C0,setCamLevel:I0,lookBy:P0,view:()=>rs,setImagery:_,setQuality:Me,setTime:_e,setPhotoreal:O,resetPuffs:ie,resetCamera:L0,destroy:D0,clouds:k,get photoreal(){return!!R}}}var wi=n=>document.getElementById(n),Nr=(n,e,t)=>n<e?e:n>t?t:n,fs=[["pitchUp","\uAE30\uC218 \uC62C\uB9AC\uAE30",["KeyW","ArrowUp"]],["pitchDown","\uAE30\uC218 \uB0B4\uB9AC\uAE30",["KeyS","ArrowDown"]],["rollLeft","\uC67C\uCABD \uC120\uD68C",["KeyA","ArrowLeft"]],["rollRight","\uC624\uB978\uCABD \uC120\uD68C",["KeyD","ArrowRight"]],["thrUp","\uC2A4\uB85C\uD2C0 \uC62C\uB9AC\uAE30 (100% \uC704\uB294 \uC560\uD504\uD130\uBC84\uB108)",["Space","KeyE"]],["thrDown","\uC2A4\uB85C\uD2C0 \uB0B4\uB9AC\uAE30",["ShiftLeft","KeyQ"]],["overdrive","OVERDRIVE \xB7 \uC6B0\uC8FC\uC5D0\uC120 \uC6CC\uD504",["KeyR"]],["gear","\uB79C\uB529 \uAE30\uC5B4",["KeyG"]],["fire","\uBBF8\uC0AC\uC77C \uBC1C\uC0AC",["KeyL"]],["eject","\uBE44\uC0C1 \uD0C8\uCD9C (\uBE60\uB974\uAC8C \uB450 \uBC88)",["KeyZ"]],["brake","\uBE0C\uB808\uC774\uD06C \xB7 \uC5D0\uC5B4\uBE0C\uB808\uC774\uD06C",["KeyB"]],["hover","\uC218\uC9C1 \uC774\uCC29\uB959 (VTOL)",["KeyH"]],["rocket","\uD575\uC735\uD569 \uB85C\uCF13 \uC218\uB3D9",["KeyN"]],["fa","\uC6B0\uC8FC \uBE44\uD589 \uBCF4\uC870 \uCF1C\uAE30\xB7\uB044\uAE30",["KeyX"]],["autopilot","\uC624\uD1A0\uD30C\uC77C\uB7FF \xB7 \uC6B0\uC8FC\uC5D0\uC120 \uBAA9\uD45C \uC815\uB82C",["KeyY"]],["target","\uBAA9\uD45C \uACE0\uB974\uAE30 (\uD589\uC131\xB7\uBCC4)",["KeyT"]],["leaveSpace","\uC6B0\uC8FC \u2192 \uAC00\uAE4C\uC6B4 \uD589\uC131 \uC9C0\uD615\uC73C\uB85C \uBCF5\uADC0",["KeyK"]],["view","\uC2DC\uC810 \uBC14\uAFB8\uAE30 (3\uC778\uCE6D \xB7 \uC870\uC885\uC11D)",["KeyC"]],["look","\uB204\uB978 \uCC44 \uB9C8\uC6B0\uC2A4\uB85C \uB458\uB7EC\uBCF4\uAE30",["KeyV"]],["map","\uC9C0\uB3C4 \uCF1C\uAE30\xB7\uB044\uAE30",["KeyJ"]],["mouse","\uB9C8\uC6B0\uC2A4 \uC870\uC885 \uCF1C\uAE30\xB7\uB044\uAE30",["KeyM"]],["fullscreen","\uC804\uCCB4 \uD654\uBA74",["KeyF"]],["pause","\uBA54\uB274 (Esc\uB3C4 \uB3FC\uC694)",["KeyP"]]],Ka=()=>Object.fromEntries(fs.map(([n,,e])=>[n,[...e]])),pg={ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192",ShiftLeft:"Shift",ShiftRight:"Shift R",ControlLeft:"Ctrl",ControlRight:"Ctrl R",AltLeft:"Alt",AltRight:"Alt R",MetaLeft:"\u2318",MetaRight:"\u2318 R",Space:"Space",Enter:"Enter",Tab:"Tab",Backquote:"`",Minus:"-",Equal:"=",BracketLeft:"[",BracketRight:"]",Backslash:"\\",Semicolon:";",Quote:"'",Comma:",",Period:".",Slash:"/",CapsLock:"Caps"},jo=n=>n?pg[n]||n.replace(/^Key/,"").replace(/^Digit/,"").replace(/^Numpad/,"Num "):"\u2014";function Xd(n,e){let t=new Set,i={overdrive:!1,gearToggle:!1,hoverToggle:!1,rocketToggle:!1,faToggle:!1,apToggle:!1,fire:!1,eject:!1},r={inside:!1,vx:0,vy:0,moved:0,t:0,locked:!1,lostAt:0,lockAt:0,right:!1},s={id:null,ox:0,oy:0,x:0,y:0},o={id:null,x:0,y:0},a={dy:0,dp:0},c=null,l=0,h=!1,u=!1,f={prev:[]},d=null,m=()=>n.keys||(n.keys=Ka()),x=z=>{let ie=m();for(let[Me]of fs)if((ie[Me]||[]).includes(z))return Me;return null},g=z=>{if(d){z.preventDefault(),z.stopPropagation();let Me=d;d=null,Me(z.code);return}if(z.target&&/INPUT|SELECT|TEXTAREA/.test(z.target.tagName))return;let ie=x(z.code);if((ie||["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(z.code))&&z.preventDefault(),!z.repeat){if(t.add(z.code),/^Digit[1-9]$/.test(z.code)&&e.digit&&e.digit(+z.code.slice(5)),z.code==="Escape"&&performance.now()-r.lostAt>400){e.pause();return}switch(ie){case"overdrive":i.overdrive=!0;break;case"gear":i.gearToggle=!0;break;case"fire":i.fire=!0;break;case"eject":i.eject=!0;break;case"hover":i.hoverToggle=!0;break;case"rocket":i.rocketToggle=!0;break;case"fa":i.faToggle=!0;break;case"leaveSpace":e.leaveSpace&&e.leaveSpace();break;case"autopilot":i.apToggle=!0;break;case"view":e.view&&e.view();break;case"map":e.map&&e.map();break;case"target":e.target&&e.target();break;case"pause":e.pause();break;case"mouse":e.toggleMouse();break;case"fullscreen":e.fullscreen();break;default:}}};addEventListener("keydown",g,!0),addEventListener("keyup",z=>t.delete(z.code)),addEventListener("blur",()=>{t.clear(),r.right=!1});let p=z=>{d=z},y=()=>n.mouse&&!u&&e.playing(),w=z=>(m()[z]||[]).some(ie=>t.has(ie));addEventListener("contextmenu",z=>{e.playing()&&z.preventDefault()}),addEventListener("mousedown",z=>{z.button===2&&(r.right=!0)}),addEventListener("mouseup",z=>{z.button===2&&(r.right=!1)}),addEventListener("pointermove",z=>{if(z.pointerType!=="mouse"||(r.inside=!0,!e.playing()||u))return;if((r.right||w("look"))&&n.freeLook){let ue=z.movementX||0,ve=z.movementY||0;Math.abs(ue)<300&&Math.abs(ve)<300&&(a.dy+=ue*.005,a.dp-=ve*.005);return}if(!y())return;let ie=z.movementX||0,Me=z.movementY||0,G=performance.now();if(!ie&&!Me||G-r.lockAt<150||Math.abs(ie)>300||Math.abs(Me)>300)return;let ae=1/(Math.min(innerWidth,innerHeight)*.2);r.vx=Nr(r.vx+ie*ae,-1,1),r.vy=Nr(r.vy+Me*ae,-1,1),r.moved=G}),document.addEventListener("mouseleave",()=>{r.inside=!1});let _=()=>{if(!(!y()||document.pointerLockElement||!document.body.requestPointerLock))try{let z=document.body.requestPointerLock();z&&z.catch&&z.catch(()=>{})}catch{}};addEventListener("mousedown",z=>{z.target&&z.target.closest&&!z.target.closest("button,input,select,a,.sheet")&&_()}),document.addEventListener("pointerlockchange",()=>{let z=r.locked;r.locked=!!document.pointerLockElement,r.lockAt=performance.now(),z&&!r.locked&&e.playing()&&(r.lostAt=performance.now(),e.pause())});let R=wi("aim"),A=wi("aimDot");addEventListener("wheel",z=>{l+=-Math.sign(z.deltaY)*.05},{passive:!0});let E=wi("stickZone"),U=wi("stick"),S=wi("knob"),M=62;E.addEventListener("pointerdown",z=>{s.id===null&&(s.id=z.pointerId,s.ox=z.clientX,s.oy=z.clientY,s.x=s.y=0,E.setPointerCapture(z.pointerId),U.style.left=z.clientX+"px",U.style.top=z.clientY+"px",U.classList.remove("hide"),S.style.transform="")}),E.addEventListener("pointermove",z=>{if(z.pointerId!==s.id)return;let ie=z.clientX-s.ox,Me=z.clientY-s.oy,G=Math.hypot(ie,Me);G>M&&(ie*=M/G,Me*=M/G),s.x=ie/M,s.y=Me/M,S.style.transform=`translate(${ie}px,${Me}px)`});let O=z=>{z.pointerId===s.id&&(s.id=null,s.x=s.y=0,U.classList.add("hide"))};E.addEventListener("pointerup",O),E.addEventListener("pointercancel",O);let L=wi("thr"),P=z=>{let ie=L.getBoundingClientRect();c=Nr((1-(z.clientY-ie.top)/ie.height)*1.2,0,1.2),c>.97&&c<1.03&&(c=1)};L.addEventListener("pointerdown",z=>{L.setPointerCapture(z.pointerId),P(z)}),L.addEventListener("pointermove",z=>{L.hasPointerCapture(z.pointerId)&&P(z)}),L.addEventListener("pointerup",()=>{c=null}),L.addEventListener("pointercancel",()=>{c=null}),((z,ie)=>{z.addEventListener("pointerdown",Me=>{Me.preventDefault(),ie(!0),z.classList.add("on")});for(let Me of["pointerup","pointercancel","pointerleave"])z.addEventListener(Me,()=>{ie(!1),z.classList.remove("on")})})(wi("bBrake"),z=>{h=z}),wi("bOD").addEventListener("pointerdown",z=>{z.preventDefault(),i.overdrive=!0}),wi("bGear").addEventListener("pointerdown",z=>{z.preventDefault(),i.gearToggle=!0}),wi("bHover").addEventListener("pointerdown",z=>{z.preventDefault(),i.hoverToggle=!0});let B=(z,ie)=>{let Me=wi(z);Me&&Me.addEventListener("pointerdown",G=>{G.preventDefault(),ie()})};B("bView",()=>e.view&&e.view()),B("bTgt",()=>e.target&&e.target()),B("bAP",()=>{i.apToggle=!0}),B("bFire",()=>{i.fire=!0}),B("bEject",()=>{i.eject=!0}),addEventListener("pointerdown",z=>{z.pointerType==="touch"&&!u&&(u=!0,e.touchMode(!0))},!0);let V=wi("lookZone");if(V){V.addEventListener("pointerdown",ie=>{!n.freeLook||o.id!==null||(o.id=ie.pointerId,o.x=ie.clientX,o.y=ie.clientY,V.setPointerCapture(ie.pointerId))}),V.addEventListener("pointermove",ie=>{ie.pointerId===o.id&&(a.dy+=(ie.clientX-o.x)*.008,a.dp-=(ie.clientY-o.y)*.008,o.x=ie.clientX,o.y=ie.clientY)});let z=ie=>{ie.pointerId===o.id&&(o.id=null)};V.addEventListener("pointerup",z),V.addEventListener("pointercancel",z)}let ee=z=>w(z)?1:0;function W(z){let ie=ee("rollRight")-ee("rollLeft"),Me=ee("pitchUp")-ee("pitchDown"),G=ee("thrUp"),ae=ee("thrDown"),ue=!!ee("brake")||h,ve=null;s.id!==null&&(ie+=s.x,Me+=-s.y);let Z=performance.now(),le=Math.min(.1,(Z-(r.t||Z))/1e3);r.t=Z;let pe=y();if(pe){if(Z-r.moved>160){let Ae=Math.exp(-le/.45);r.vx*=Ae,r.vy*=Ae}!ie&&!Me&&(ie=r.vx,Me=-r.vy)}else r.vx=r.vy=0;R&&(R.classList.toggle("hide",!pe),pe&&(A.style.transform=`translate(${(r.vx*38).toFixed(1)}px,${(r.vy*38).toFixed(1)}px)`));let ge=navigator.getGamepads?[...navigator.getGamepads()].find(Ae=>Ae):null;if(ge){let Ae=qe=>Math.abs(ge.axes[qe]||0)>.12?ge.axes[qe]:0,q=qe=>ge.buttons[qe]?ge.buttons[qe].value||(ge.buttons[qe].pressed?1:0):0,st=qe=>{let re=q(qe)>.5,X=f.prev[qe];return f.prev[qe]=re,re&&!X};ie+=Ae(0),Me+=-Ae(1),G+=q(7),ae+=q(6),q(1)>.5&&(ue=!0),st(0)&&(i.overdrive=!0),st(3)&&(i.gearToggle=!0),st(2)&&(i.hoverToggle=!0),st(4)&&(i.rocketToggle=!0),st(5)&&(i.apToggle=!0),st(8)&&e.view&&e.view(),st(9)&&e.pause(),n.freeLook&&(a.dy+=Ae(2)*.04,a.dp-=Ae(3)*.04)}c!==null&&(ve=c),l&&(ve=Nr(z.thr+l,0,1.2),l=0),n.invert&&(Me=-Me);let Le={steer:Nr(ie,-1,1),pitch:Nr(Me,-1,1),thrUp:Nr(G,0,1),thrDown:Nr(ae,0,1),thrSet:ve,brake:ue,overdrive:i.overdrive,gearToggle:i.gearToggle,hoverToggle:i.hoverToggle,rocketToggle:i.rocketToggle,faToggle:i.faToggle,apToggle:i.apToggle,fire:i.fire,eject:i.eject,sens:n.sens};return i.overdrive=i.gearToggle=i.hoverToggle=i.rocketToggle=i.faToggle=i.apToggle=i.fire=i.eject=!1,Le}function oe(){let z={dy:a.dy,dp:a.dp,held:!!(n.freeLook&&(r.right||w("look")||o.id!==null||a.dy||a.dp))};return a.dy=a.dp=0,z}return{read:W,readLook:oe,flush:()=>{for(let z of Object.keys(i))i[z]=!1;l=0},lock:_,captureKey:p,isTouch:()=>u}}var qd=Math.PI/180;function $d(n,e){let t=n.getContext("2d"),i=new Map,r=0,s=c=>{let l=i.get(c);if(!l&&(l={img:new Image,ok:null,used:r},l.img.decoding="async",l.img.onload=()=>{l.ok=!0},l.img.onerror=()=>{l.ok=!1},l.img.src=c,i.set(c,l),i.size>220)){let h=[...i.entries()].sort((u,f)=>u[1].used-f[1].used).slice(0,60);for(let[u]of h)i.delete(u)}return l.used=r,l},o=(c,l)=>[c/(2*Math.PI)+.5,(1-Math.log(Math.tan(Math.PI/4+l/2))/Math.PI)/2];function a(c,l){r++;let h=Math.min(2,devicePixelRatio||1),u=n.clientWidth,f=n.clientHeight;if(!u)return;n.width!==Math.round(u*h)&&(n.width=Math.round(u*h),n.height=Math.round(f*h)),t.setTransform(h,0,0,h,0,0),t.clearRect(0,0,u,f),t.save(),t.beginPath(),t.arc(u/2,f/2,u/2,0,Math.PI*2),t.clip(),t.fillStyle="#10151c",t.fillRect(0,0,u,f);let d=c.gs||0,m=Math.min(4e6,Math.max(6e3,(c.agl||0)*3,d*90)),x=l.radius,g=l.mercator,p=g?Math.max(-1.45,Math.min(1.45,c.lat)):c.lat,y=2*Math.PI*x*(g?Math.cos(p):1),w=u/m,_=Math.round(Math.log2(y*w/256/(g?1:2)));_=Math.max(0,Math.min(l.maxZoom,_));let R=g?2**_:2**(_+1),A=2**_,E,U;if(g){let[P,k]=o(c.lon,p);E=P*R,U=k*A}else E=(c.lon/qd+180)/360*R,U=(90-c.lat/qd)/180*A;let S=g?y/R*w:2*Math.PI*x*Math.cos(c.lat)/R*w,M=g?S:Math.PI*x/A*w;t.translate(u/2,f/2),t.rotate(-c.heading);let O=Math.ceil(u*.75/Math.min(S,M))+1;for(let P=-O;P<=O;P++)for(let k=-O;k<=O;k++){let B=Math.floor(E)+k,V=Math.floor(U)+P;if(V<0||V>=A)continue;let ee=(B%R+R)%R,W=(B-E)*S,oe=(V-U)*M,N=!1;for(let z=0;z<=Math.min(_,6)&&!N;z++){let ie=_-z,Me=2**z,G=Math.floor(ee/Me),ae=Math.floor(V/Me),ue=s(l.url(ie,G,ae));if(ue.ok){let ve=ue.img.naturalWidth/Me,Z=ue.img.naturalHeight/Me;t.drawImage(ue.img,ee%Me*ve,V%Me*Z,ve,Z,W,oe,S+.6,M+.6),N=!0}}}if(c.target){let k=Math.atan2(Math.sin(c.target.lon-c.lon),Math.cos(c.target.lon-c.lon))*x*Math.cos(c.lat)*w,B=(c.target.lat-c.lat)*x*w,V=Math.hypot(k,B),ee=u/2-10,W=V>ee?ee/V:1;t.fillStyle="#5fe3ff",t.strokeStyle="#fff",t.lineWidth=2,t.beginPath(),t.arc(k*W,-B*W,5,0,Math.PI*2),t.fill(),t.stroke()}t.restore(),t.save(),t.translate(u/2,f/2),t.strokeStyle="rgba(255,255,255,0.35)",t.lineWidth=1,t.beginPath(),t.arc(0,0,u/4,0,Math.PI*2),t.stroke();let L=-c.heading-Math.PI/2;if(t.fillStyle="#ff453a",t.font="600 11px system-ui,-apple-system,sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("N",Math.cos(L)*(u/2-11),Math.sin(L)*(u/2-11)),t.fillStyle="#fff",t.strokeStyle="rgba(0,0,0,0.6)",t.lineWidth=1.5,t.beginPath(),t.moveTo(0,-9),t.lineTo(6.5,7),t.lineTo(0,3.5),t.lineTo(-6.5,7),t.closePath(),t.fill(),t.stroke(),t.restore(),e){let P=m/4;e.textContent=P>=1e3?`${P>=1e4?Math.round(P/1e3):(P/1e3).toFixed(1)} km`:`${Math.round(P)} m`}}return{draw:a}}var ds=180/Math.PI,mg=["\uBD81","\uBD81\uB3D9","\uB3D9","\uB0A8\uB3D9","\uB0A8","\uB0A8\uC11C","\uC11C","\uBD81\uC11C"],Ti=null,Za=null;function Zd(n="data/places.json"){return Za||(Za=fetch(n).then(e=>e.json()).then(e=>(Ti=e,e)).catch(e=>{throw Za=null,e})),Za}function gg(n,e,t){let i=!1;for(let r of n)for(let s=0,o=r.length-2;s<r.length;o=s,s+=2){let a=r[s],c=r[s+1],l=r[o],h=r[o+1];c>t!=h>t&&e<(l-a)*(t-c)/(h-c)+a&&(i=!i)}return i}function ja(n,e,t){for(let i of n){let r=i.b;if(!(e<r[0]||e>r[2]||t<r[1]||t>r[3])&&gg(i.r,e,t))return i}return null}var Yd=n=>n.replace(/(특별시|광역시|특별자치시)$/,"");function jd(n,e){if(!Ti)return null;let t=Math.round(e*ds*1e3),i=Math.round(n*ds*1e3),r=ja(Ti.countries,t,i),s="",o=r&&r.n==="\uB300\uD55C\uBBFC\uAD6D"?ja(Ti.korea,t,i):null;if(o)s=`\uB300\uD55C\uBBFC\uAD6D ${o.p} ${o.n}`;else if(r){let f=ja(Ti.admin1,t,i);s=f&&f.n!==r.n?`${r.n} ${f.n}`:r.n}let a=null,c=1/0,l=0,h=Math.cos(n);for(let f of Ti.places){let d=f[1]/ds-n;if(Math.abs(d)>.04)continue;let m=f[2]/ds-e;m=Math.atan2(Math.sin(m),Math.cos(m));let x=Math.hypot(d,m*h)*6371;if(x>250)continue;let g=x/(1+Math.log10(1+f[3]/1e5));g<c&&(c=g,a=f,l=x)}let u="";if(a){let f=a[1]/ds,d=e-a[2]/ds;if(l<2.5)u=`${Yd(a[0])} \uC0C1\uACF5`;else{let m=Math.atan2(Math.sin(d)*Math.cos(n),Math.cos(f)*Math.sin(n)-Math.sin(f)*Math.cos(n)*Math.cos(d));u=`${Yd(a[0])} ${mg[Math.round((m*ds+360)%360/45)%8]}\uCABD ${l<20?l.toFixed(1):Math.round(l)} km`}}if(!r){let f=ja(Ti.admin1,t,i);s=f?f.n:a&&l<8?"":"\uBC14\uB2E4 \uC704"}return{area:s,near:u}}var Wl=n=>n.toLowerCase().replace(/[\s·,.\-()]/g,"");function Xl(n){let e=n[0];for(let s of n)s.length>e.length&&(e=s);let t=0,i=0;for(let s=0;s<e.length;s+=2)t+=e[s],i+=e[s+1];let r=e.length/2;return[i/r/1e3,t/r/1e3]}function Jd(n,e=[]){let t=n.trim().split(/\s+/).map(Wl).filter(Boolean);if(!t.length)return[];let i=[],r=(a,c,l)=>{let h=Wl(a),u=Wl(c);if(!t.every(m=>u.includes(m)))return-1;let f=t[t.length-1];return(h===f?100:h.startsWith(f)?60:h.includes(f)?35:15)+Math.log10(1+(l||0))*4},s=(a,c,l,h,u)=>{u>=0&&i.push({name:a,sub:c,lat:l,lon:h,sc:u})};for(let a of e)s(a.name,a.sub||"",a.lat,a.lon,r(a.name,`${a.name} ${a.sub||""}`,5e6)+5);if(Ti){for(let a of Ti.places)s(a[0],"\uB3C4\uC2DC",a[1],a[2],r(a[0],a[0],a[3]));for(let a of Ti.korea){let c=Xl(a.r);s(a.n,`\uB300\uD55C\uBBFC\uAD6D ${a.p}`,c[0],c[1],r(a.n,`${a.p} ${a.n}`,3e5))}for(let a of Ti.admin1){let c=Xl(a.r);s(a.n,"\uC8FC\xB7\uB3C4",c[0],c[1],r(a.n,a.n,1e6))}for(let a of Ti.countries){let c=Xl(a.r);s(a.n,"\uB098\uB77C",c[0],c[1],r(a.n,a.n,3e7))}}i.sort((a,c)=>c.sc-a.sc);let o=new Set;return i.filter(a=>{let c=`${a.name}|${a.lat.toFixed(1)}|${a.lon.toFixed(1)}`;return o.has(c)?!1:(o.add(c),!0)}).slice(0,12)}var ql=new Map,Kd=0;async function Qd(n){if(n=n.trim(),n.length<2)return[];if(ql.has(n))return ql.get(n);let e=1100-(Date.now()-Kd);e>0&&await new Promise(s=>setTimeout(s,e)),Kd=Date.now();let t=`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=8&accept-language=ko,en&q=${encodeURIComponent(n)}`,i=await fetch(t,{headers:{Accept:"application/json"}});if(!i.ok)throw new Error(`geocoder ${i.status}`);let r=(await i.json()).map(s=>{let o=String(s.display_name||"").split(",").map(a=>a.trim());return{name:s.name||o[0],sub:o.slice(1,4).join(", "),lat:+s.lat,lon:+s.lon}});return ql.set(n,r),r}var Xs=(n,e,t)=>n<e?e:n>t?t:n,ep=n=>Math.atan2(Math.sin(n),Math.cos(n));function tp(){return{on:!1,nav:!1,alt:0,hdg:0,spd:0,thrI:0,why:""}}function $l(n){return n.onGround?"\uC9C0\uC0C1\uC5D0\uC11C\uB294 \uC624\uD1A0\uD30C\uC77C\uB7FF\uC744 \uCF24 \uC218 \uC5C6\uC5B4\uC694":n.hover?"VTOL \uC911\uC5D0\uB294 \uC624\uD1A0\uD30C\uC77C\uB7FF\uC744 \uC4F8 \uC218 \uC5C6\uC5B4\uC694":!n.P.air||n.q<2500?"\uC624\uD1A0\uD30C\uC77C\uB7FF\uC740 \uB300\uAE30 \uC911 \uBE44\uD589\uC5D0\uC11C\uB9CC \uB3FC\uC694":n.gear?"\uBC14\uD034\uB97C \uC62C\uB9AC\uACE0 \uCF1C\uC138\uC694":n.stall?"\uC2E4\uC18D \uC911\uC774\uC5D0\uC694":n.od.state==="charge"||n.od.state==="burst"?"OVERDRIVE \uC911\uC774\uC5D0\uC694":""}function np(n,e){n.on=!0,n.alt=Math.round(e.alt/50)*50,n.hdg=e.heading,n.spd=Math.max(300,Math.round(e.kmh/10)*10),n.thrI=Math.min(e.thr,1.2),n.nav=!!(e.target&&e.target.earth),n.why=""}function ps(n,e=""){n.on=!1,n.nav=!1,n.why=e}function xg(n,e){let t=e.lon-n.lon;return Math.atan2(Math.sin(t)*Math.cos(e.lat),Math.cos(n.lat)*Math.sin(e.lat)-Math.sin(n.lat)*Math.cos(e.lat)*Math.cos(t))}function ip(n,e,t,i){if(!n.on)return t;let r=$l(e);if(r)return ps(n,r),t;n.alt=Math.max(150,n.alt+(t.pitch||0)*250*i),n.nav&&Math.abs(t.steer||0)>.25&&(n.nav=!1),n.nav&&e.target?n.hdg=xg(e,e.target):n.hdg=ep(n.hdg+(t.steer||0)*.35*i),n.spd=Xs(n.spd+((t.thrUp||0)-(t.thrDown||0))*150*i,250,3600);let s=Math.max(60,e.kmh/3.6),o=Math.min(120,.3*s),a=Xs((n.alt-e.alt)*.06,-o,o),c=Math.asin(Xs(a/s,-.5,.5)),l=Xs(ep(n.hdg-e.heading)*2.5,-.52,.52),h=n.spd/3.6-s;n.thrI=Xs(n.thrI+h*.0025*i*60/60,0,1.2);let u=Xs(n.thrI+h*.02,0,1.2);return{...t,steer:0,pitch:0,thrUp:0,thrDown:0,thrSet:u,apGamma:c,apBank:l}}function rp(){let n=null,e,t,i,r,s,o,a,c,l,h,u,f=!0,d,m,x=!1,g={},p=[],y=["pullUp","terrain","terrainAhead","cautionTerrain","sinkRate","dontSink","tooLowGear","tooLowTerrain","bankAngle","stall","overspeed","overheat","minimums","approachingMinimums","c2500","c1000","c500","c400","c300","c200","c100","c50","c40","c30","c20","c10","overdriveEngaged","warpEngaged","engTurbofan","engAfterburner","engRamjet","engScramjet","engFusion","engVtol"];function w(Z){let le=n.sampleRate*2,pe=n.createBuffer(1,le,n.sampleRate),ge=pe.getChannelData(0),Le=0;for(let Ae=0;Ae<le;Ae++){let q=Math.random()*2-1;Z?(Le=(Le+.02*q)/1.02,ge[Ae]=Le*3.5):ge[Ae]=q}return pe}let _=Z=>{let le=n.createBufferSource();return le.buffer=Z,le.loop=!0,le.start(),le},R=(Z,le,pe=.7)=>{let ge=n.createBiquadFilter();return ge.type=Z,ge.frequency.value=le,ge.Q.value=pe,ge},A=(Z=0)=>{let le=n.createGain();return le.gain.value=Z,le};function E(){if(n){n.resume();return}let Z=window.AudioContext||window.webkitAudioContext;if(!Z)return;n=new Z,e=A(f?.55:0),e.connect(n.destination);let le=w(!0),pe=w(!1);t=R("lowpass",160),i=A(),_(le).connect(t).connect(i).connect(e),r=R("bandpass",500,.6),s=A(),_(pe).connect(r).connect(s).connect(e),o=n.createOscillator(),o.type="triangle",o.frequency.value=900;let ge=R("bandpass",1800,3);a=A(),o.connect(ge).connect(a).connect(e),o.start(),c=n.createOscillator(),c.type="sawtooth",c.frequency.value=46;let Le=n.createOscillator();Le.type="sawtooth",Le.frequency.value=46.7;let Ae=R("lowpass",240);l=A(),c.connect(Ae),Le.connect(Ae),Ae.connect(l).connect(e),c.start(),Le.start(),h=R("highpass",600),u=A(),_(pe).connect(h).connect(u).connect(e),d=A(.95),d.connect(e),m=A();let q=R("lowpass",260);_(le).connect(q).connect(m).connect(e);let st=n.createOscillator();st.type="square",st.frequency.value=22;let qe=A(0);st.connect(qe).connect(m.gain),st.start(),m._depth=qe,L()}let U="real",S="https://raw.githubusercontent.com/tylerbmusic/GPWS-files_geofs/main/",M="https://raw.githubusercontent.com/ISA1716/GeoFS-GPWS-Alarms-and-Callouts/main/",O={pullUp:M+"Pull%20Up%20Boeing.mp3",bankAngle:S+"bank-angle.wav",stall:S+"stall.wav",overspeed:M+"Overspeed%20Airbus.mp3",dontSink:S+"dont-sink.wav",tooLowGear:S+"too-low_gear.wav",minimums:S+"minimum.wav",c2500:S+"2500.wav",c1000:S+"1000.wav",c500:S+"500.wav",c400:S+"400.wav",c300:S+"300.wav",c200:S+"200.wav",c100:S+"100.wav",c50:S+"50.wav",c40:S+"40.wav",c30:S+"30.wav",c20:S+"20.wav",c10:S+"10.wav"};async function L(){let Z=U==="classic"?"gpws-classic":"gpws",le=U;if(le==="real"){await Promise.all(y.map(async pe=>{for(let ge of[O[pe],`audio/gpws/${pe}.mp3`])if(ge)try{let Le=await fetch(ge,{mode:"cors"});if(le!==U)return;if(!Le.ok)continue;g[pe]=await new Promise(async(Ae,q)=>n.decodeAudioData(await Le.arrayBuffer(),Ae,q));return}catch{}}));return}await Promise.all(y.map(async pe=>{try{let ge=await fetch(`audio/${Z}/${pe}.mp3`);if(le!==U||!ge.ok)return;let Le=await ge.arrayBuffer();g[pe]=await new Promise((Ae,q)=>n.decodeAudioData(Le,Ae,q))}catch{}}))}let P=()=>Object.fromEntries(Object.entries(g).map(([Z,le])=>[Z,le.duration]));function k(){for(let Z of p.splice(0))try{Z.stop()}catch{}}function B(Z){for(let le=0;le<2;le++){let pe=Z+le*.45,ge=n.createOscillator();ge.type="sawtooth",ge.frequency.setValueAtTime(380,pe),ge.frequency.exponentialRampToValueAtTime(1250,pe+.36);let Le=R("bandpass",900,1.2),Ae=A();Ae.gain.setValueAtTime(1e-4,pe),Ae.gain.exponentialRampToValueAtTime(.22,pe+.04),Ae.gain.setValueAtTime(.22,pe+.3),Ae.gain.exponentialRampToValueAtTime(1e-4,pe+.38),ge.connect(Le).connect(Ae).connect(d),ge.start(pe),ge.stop(pe+.4),p.push(ge)}}function V(Z,le){if(!n)return;le&&(k(),ee=0);let pe=Math.max(n.currentTime+.03,ee);for(let ge of Z){if(ge==="whoop"){(U!=="real"||!O.pullUp)&&(B(pe),pe+=.9);continue}let Le=g[ge];if(!Le){pe+=.6;continue}let Ae=n.createBufferSource();Ae.buffer=Le,Ae.connect(d),Ae.start(pe),p.push(Ae),Ae.onended=()=>{let q=p.indexOf(Ae);q>=0&&p.splice(q,1)},pe+=Le.duration+.08}ee=pe}let ee=0;function W(Z){!n||Z===x||(x=Z,N(m.gain,Z?.12:0,.05),N(m._depth.gain,Z?.12:0,.05))}function oe(Z){f=Z,e&&e.gain.setTargetAtTime(Z?.55:0,n.currentTime,.1)}let N=(Z,le,pe=.12)=>Z.setTargetAtTime(le,n.currentTime,pe);function z(Z){if(!n)return;let le=Z.crashT<=0&&Z.ftl.state!=="warp",pe=le?Math.max(0,Z.spool):0,ge=Z.engine,Le=Math.min(1,Math.sqrt(Z.rho/.4)),Ae=ge==="TURBOFAN"||ge==="AFTERBURNER",q=ge==="AFTERBURNER"?Math.min(1,Math.max(0,(pe-1)/.2)):0,st=ge==="FUSION"||ge==="VTOL"||Z.hover?Math.min(1,Z.thrust/4e5):0,qe=ge==="SCRAMJET"?Math.max(.35,Math.min(1,Z.thrust/65e4)):ge==="RAMJET"?.3:0,re=ge==="RAMJET"?1:0,X=Z.od.warp;N(a.gain,le&&Ae?.015+pe*.03:0),N(o.frequency,700+Math.min(1,pe)*1900),N(s.gain,le?(Ae?.05+Math.min(1,pe)*.12+q*.12:0)+qe*.28+X*.25:0),N(r.frequency,300+Math.min(1,pe)*500+qe*900),N(i.gain,le?q*.55+st*.4+X*.6+re*.5+(Ae?.05:0):0),N(t.frequency,90+q*120+st*60),N(l.gain,le?st*.09+X*.05:0),N(c.frequency,40+st*22+X*30);let J=Math.min(1,Math.max(0,Math.log10(Math.max(1,Z.q)/40)/3.6));N(u.gain,le?J*.3*Le+X*.2*Le:0),N(h.frequency,400+Math.min(1,Z.kmh/3e3)*2e3)}function ie(Z,le,pe){if(!n)return;let ge=n.currentTime,Le=n.createBufferSource();Le.buffer=w(!1);let Ae=R("lowpass",le);Ae.frequency.setValueAtTime(le,ge),Ae.frequency.exponentialRampToValueAtTime(60,ge+Z);let q=A();q.gain.setValueAtTime(pe,ge),q.gain.exponentialRampToValueAtTime(.001,ge+Z),Le.connect(Ae).connect(q).connect(e),Le.start(ge),Le.stop(ge+Z);let st=n.createOscillator();st.frequency.setValueAtTime(70,ge),st.frequency.exponentialRampToValueAtTime(30,ge+Z*.6);let qe=A();qe.gain.setValueAtTime(pe*.8,ge),qe.gain.exponentialRampToValueAtTime(.001,ge+Z*.6),st.connect(qe).connect(e),st.start(ge),st.stop(ge+Z)}function Me(Z,le,pe,ge,Le="sine"){if(!n)return;let Ae=n.currentTime,q=n.createOscillator();q.type=Le,q.frequency.setValueAtTime(Z,Ae),q.frequency.exponentialRampToValueAtTime(le,Ae+pe);let st=A();st.gain.setValueAtTime(1e-4,Ae),st.gain.exponentialRampToValueAtTime(ge,Ae+pe*.8),st.gain.exponentialRampToValueAtTime(1e-4,Ae+pe);let qe=R("lowpass",3e3);q.connect(qe).connect(st).connect(e),q.start(Ae),q.stop(Ae+pe)}function G(){if(!n)return;let Z=n.currentTime;for(let le=0;le<2;le++)[[784,0],[988,.13],[1175,.26]].forEach(([pe,ge])=>{let Le=Z+le*.5+ge,Ae=n.createOscillator();Ae.type="triangle",Ae.frequency.setValueAtTime(pe,Le);let q=n.createOscillator();q.frequency.value=18;let st=n.createGain();st.gain.value=pe*.02,q.connect(st).connect(Ae.frequency);let qe=A();qe.gain.setValueAtTime(1e-4,Le),qe.gain.exponentialRampToValueAtTime(.12,Le+.02),qe.gain.exponentialRampToValueAtTime(1e-4,Le+.3),Ae.connect(qe).connect(e),Ae.start(Le),Ae.stop(Le+.32),q.start(Le),q.stop(Le+.32)})}function ae(Z,le=!0){if(!n)return;let pe=n.currentTime,ge=n.createOscillator();ge.type="sawtooth",ge.frequency.setValueAtTime(150,pe),ge.frequency.linearRampToValueAtTime(185,pe+Z*.5),ge.frequency.linearRampToValueAtTime(140,pe+Z);let Le=R("bandpass",420,2.5),Ae=A();Ae.gain.setValueAtTime(1e-4,pe),Ae.gain.exponentialRampToValueAtTime(.05,pe+.15),Ae.gain.setValueAtTime(.05,pe+Z-.2),Ae.gain.exponentialRampToValueAtTime(1e-4,pe+Z),ge.connect(Le).connect(Ae).connect(e),ge.start(pe),ge.stop(pe+Z+.05),le&&setTimeout(()=>ue(.35),Z*1e3)}function ue(Z){if(!n)return;let le=n.currentTime,pe=n.createOscillator();pe.frequency.setValueAtTime(110,le),pe.frequency.exponentialRampToValueAtTime(45,le+.18);let ge=A();ge.gain.setValueAtTime(Z,le),ge.gain.exponentialRampToValueAtTime(.001,le+.22),pe.connect(ge).connect(e),pe.start(le),pe.stop(le+.25)}function ve(Z){Z==="inlet"?(ae(1.2,!0),Me(1800,500,1.3,.06,"triangle")):Z==="ramjet"?(ie(.9,500,.6),Me(70,160,1.2,.2,"sawtooth")):Z==="scram"?(Me(300,2600,1.3,.16,"sawtooth"),ie(1.2,3e3,.25)):Z==="ignite"&&Me(500,3800,.7,.2)}return{start:E,update:z,setEnabled:oe,modePhase:ve,say:V,stopVoice:k,shaker:W,durations:P,setVoice:Z=>{Z!==U&&(U=Z,n&&L())},gear:Z=>ae(3.4,!1),gearLock:()=>ue(.4),boom:()=>ie(1.4,900,.9),crash:()=>ie(2.2,1400,1),charge:()=>Me(180,1400,1,.25),overdrive:()=>{ie(2.5,2500,1),Me(900,120,2.5,.2)},afterburner:()=>ie(.6,600,.35),ftlCharge:()=>{Me(60,900,3,.22,"sawtooth"),Me(120,1800,3,.12)},ftlJump:()=>{ie(3.5,4e3,.9),Me(1600,40,3.5,.3,"sawtooth")},ftlArrive:()=>{ie(1.8,1200,.7),Me(900,90,1.8,.2)},warpExit:()=>{ue(1),Me(95,28,1.1,.55),ie(.8,320,.7)},blip:()=>Me(600,900,.12,.08),missile:()=>{ie(1.8,3200,.55),Me(220,1400,.5,.08,"sawtooth")},explode:(Z=0)=>{let le=Math.max(.08,Math.min(1,600/(Z+300)));ie(2.6,300+1800*le,1*le)},nukeFlash:(Z=0)=>{let le=Math.max(.05,Math.min(1,3e3/(Z+1500)));ie(.6,6e3,.25*le)},nuke:(Z=0)=>{let le=Math.max(.15,Math.min(1,6e3/(Z+2e3)));ue(1),ie(7.5,250+900*le,1.1*le),Me(60,22,6,.6*le),setTimeout(()=>ie(5,180+400*le,.6*le),700)},eject:()=>{ue(.8),ie(1.2,2400,.8)},chute:()=>ie(.5,900,.35),apOff:G}}function sp(n){let e=n.getContext("2d"),t=560,i=[],r="off",s=0,o=0,a=0,c=0,l=0,h=0,u=1,f=3,d=2.5;function m(w,_){let R=Math.random()*Math.PI*2,A=.02+Math.random()*1.1;return w.x=Math.cos(R)*A,w.y=Math.sin(R)*A,w.z=_?.8+Math.random()*.2:.05+Math.random()*.95,w.hue=Math.random()<.7?205+Math.random()*30:260+Math.random()*40,w}for(let w=0;w<t;w++)i.push(m({},!1));function x(){u=Math.min(1.5,window.devicePixelRatio||1),l=Math.round(innerWidth*u),h=Math.round(innerHeight*u),n.width=l,n.height=h}addEventListener("resize",()=>{r!=="off"&&x()});function g(w){let _=Math.min(.05,(w-o)/1e3||0);o=w,s+=_;let R=0,A=0,E=0,U=0,S=0;if(r==="charge"){let P=Math.min(1,s/f);R=.03+P*P*P*1.6,A=Math.min(1,P*1.6),E=P*P*.9,U=P*P*.5}else if(r==="warp")R=2.6,A=1,E=1,U=.8+.2*Math.sin(s*7),S=Math.max(0,1-s/.35);else if(r==="arrive"){let P=Math.min(1,s/d);if(R=2.6*(1-P)**3,A=1-P*P,E=(1-P)**1.6,U=(1-P)*.6,S=Math.max(0,1-s/.5),P>=1){y();return}}c+=(R-c)*Math.min(1,_*4),n.style.opacity=A.toFixed(3),e.globalCompositeOperation="source-over",e.clearRect(0,0,l,h),e.fillStyle=`rgba(2,3,12,${E})`,e.fillRect(0,0,l,h);let M=l/2,O=h/2,L=Math.max(l,h)*.45;e.globalCompositeOperation="lighter",e.lineCap="round";for(let P of i){let k=P.z;if(P.z-=c*_*.6,P.z<=.015){m(P,!0);continue}let B=Math.min(.9,c*.16+(k-P.z)*2),V=Math.min(1.2,P.z+B*P.z),ee=M+P.x/P.z*L,W=O+P.y/P.z*L,oe=M+P.x/V*L,N=O+P.y/V*L;if(ee<-50||ee>l+50||W<-50||W>h+50){m(P,!0);continue}let z=1-P.z;e.strokeStyle=`hsla(${P.hue},90%,${68+z*25}%,${Math.min(1,.25+z*.9)})`,e.lineWidth=(.6+z*2.4)*u,e.beginPath(),e.moveTo(oe,N),e.lineTo(ee,W),e.stroke()}if(U>.01){let P=e.createRadialGradient(M,O,0,M,O,L*.9);P.addColorStop(0,`rgba(210,225,255,${.55*U})`),P.addColorStop(.12,`rgba(120,140,255,${.28*U})`),P.addColorStop(.5,`rgba(70,40,160,${.12*U})`),P.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=P,e.fillRect(0,0,l,h),e.lineWidth=1.5*u;for(let k=0;k<6;k++){let B=(s*c*.9+k/6)%1,V=L*.05/Math.max(.04,1-B);e.strokeStyle=`rgba(150,170,255,${.18*U*(1-B)})`,e.beginPath(),e.ellipse(M,O,V,V*.92,0,0,Math.PI*2),e.stroke()}}S>0&&(e.globalCompositeOperation="source-over",e.fillStyle=`rgba(255,255,255,${S})`,e.fillRect(0,0,l,h)),a=requestAnimationFrame(g)}function p(w,_={}){if(_.charge&&(f=_.charge),_.arrive&&(d=_.arrive),r==="off"){x(),o=performance.now(),c=0;for(let R of i)m(R,!1)}r=w,s=0,a||(a=requestAnimationFrame(g))}function y(){r="off",cancelAnimationFrame(a),a=0,n.style.opacity="0",e.clearRect(0,0,l,h)}return{set:p,stop:y,get phase(){return r}}}function op(n,e=()=>{}){!("serviceWorker"in navigator)||!/^https?:$/.test(location.protocol)||(navigator.serviceWorker.register("sw.js").catch(()=>{}),navigator.serviceWorker.ready.then(t=>t.active&&t.active.postMessage({type:"version"})).catch(()=>{}),navigator.serviceWorker.addEventListener("message",t=>{let i=t.data||{};i.type==="precache-progress"&&n(`\uC624\uD504\uB77C\uC778 \uC900\uBE44 ${Math.round(i.done/i.total*100)}%`),i.type==="version"&&e(i.version),i.type==="precache-done"&&(n("\uC624\uD504\uB77C\uC778 \uC0AC\uC6A9 \uAC00\uB2A5"),setTimeout(()=>n(""),4e3))}))}var Ai=Math.PI/180,Qa=86400,vg=36525*Qa,_g=23.4392911*Ai,ec=Date.UTC(2e3,0,1,12);var lp={mercury:[[.38709927,.20563593,7.00497902,252.2503235,77.45779628,48.33076593],[37e-8,1906e-8,-.00594749,149472.67411175,.16047689,-.12534081]],venus:[[.72333566,.00677672,3.39467605,181.9790995,131.60246718,76.67984255],[39e-7,-4107e-8,-7889e-7,58517.81538729,.00268329,-.27769418]],emb:[[1.00000261,.01671123,-1531e-8,100.46457166,102.93768193,0],[562e-8,-4392e-8,-.01294668,35999.37244981,.32327364,0]],mars:[[1.52371034,.0933941,1.84969142,-4.55343205,-23.94362959,49.55953891],[1847e-8,7882e-8,-.00813131,19140.30268499,.44441088,-.29257343]],jupiter:[[5.202887,.04838624,1.30439695,34.39644051,14.72847983,100.47390909],[-11607e-8,-13253e-8,-.00183714,3034.74612775,.21252668,.20469106]],saturn:[[9.53667594,.05386179,2.48599187,49.95424423,92.59887831,113.66242448],[-.0012506,-50991e-8,.00193609,1222.49362201,-.41897216,-.28867794]],uranus:[[19.18916464,.04725744,.77263783,313.23810451,170.9542763,74.01692503],[-.00196176,-4397e-8,-.00242939,428.48202785,.40805281,.04240589]],neptune:[[30.06992276,.00859048,1.77004347,-55.12002969,44.96476227,131.78422574],[26291e-8,5105e-8,35372e-8,218.45945325,-.32241464,-.00508664]],pluto:[[39.48211675,.2488273,17.14001206,238.92903833,224.06891629,110.30393684],[-31596e-8,517e-7,4818e-8,145.20780515,-.04062942,-.01183482]]},lr=[{id:"sun",name:"\uD0DC\uC591",en:"SUN",gm:132712440018e9,r:6957e5,pole:[286.13,63.87],w:[84.176,14.1844],color:[1,.93,.8],star:!0},{id:"mercury",name:"\uC218\uC131",en:"MERCURY",gm:22032e9,r:2439700,pole:[281.0103,61.4155],w:[329.5469,6.1385025],color:[.6,.57,.54]},{id:"venus",name:"\uAE08\uC131",en:"VENUS",gm:324859e9,r:6051800,pole:[272.76,67.16],w:[160.2,-1.4813688],color:[.95,.86,.62]},{id:"earth",name:"\uC9C0\uAD6C",en:"EARTH",gm:3986004418e5,r:6371e3,pole:[0,90],w:[190.147,360.9856235],color:[.35,.55,.95],land:!0},{id:"moon",name:"\uB2EC",en:"MOON",parent:"earth",gm:49048695e5,r:1737400,pole:[269.9949,66.5392],w:[38.3213,13.17635815],color:[.7,.7,.68],land:!0},{id:"mars",name:"\uD654\uC131",en:"MARS",gm:4282837e7,r:3389500,pole:[317.68143,52.8865],w:[176.63,350.89198226],color:[.85,.45,.28],land:!0},{id:"phobos",name:"\uD3EC\uBCF4\uC2A4",en:"PHOBOS",parent:"mars",gm:708700,r:11100,orbit:[9376e3,.31891023],color:[.5,.45,.42]},{id:"deimos",name:"\uB370\uC774\uBAA8\uC2A4",en:"DEIMOS",parent:"mars",gm:96e3,r:6200,orbit:[23463e3,1.263],color:[.55,.5,.45]},{id:"jupiter",name:"\uBAA9\uC131",en:"JUPITER",gm:126686534e9,r:69911e3,pole:[268.056595,64.495303],w:[284.95,870.536],color:[.85,.74,.6]},{id:"io",name:"\uC774\uC624",en:"IO",parent:"jupiter",gm:5959916e6,r:1821600,orbit:[4217e5,1.769137786],color:[.92,.85,.45]},{id:"europa",name:"\uC720\uB85C\uD30C",en:"EUROPA",parent:"jupiter",gm:3202739e6,r:1560800,orbit:[671034e3,3.551181],color:[.85,.8,.72]},{id:"ganymede",name:"\uAC00\uB2C8\uBA54\uB370",en:"GANYMEDE",parent:"jupiter",gm:9887834e6,r:2634100,orbit:[1070412e3,7.15455296],color:[.6,.57,.52]},{id:"callisto",name:"\uCE7C\uB9AC\uC2A4\uD1A0",en:"CALLISTO",parent:"jupiter",gm:7179289e6,r:2410300,orbit:[1882709e3,16.6890184],color:[.45,.42,.38]},{id:"saturn",name:"\uD1A0\uC131",en:"SATURN",gm:37931187e9,r:58232e3,pole:[40.589,83.537],w:[38.9,810.7939024],color:[.9,.82,.62],rings:[74e6,137e6]},{id:"titan",name:"\uD0C0\uC774\uD0C4",en:"TITAN",parent:"saturn",gm:8978138e6,r:2574700,orbit:[122187e4,15.945],color:[.85,.65,.35]},{id:"enceladus",name:"\uC5D4\uCF08\uB77C\uB450\uC2A4",en:"ENCELADUS",parent:"saturn",gm:7211e6,r:252100,orbit:[237948e3,1.370218],color:[.95,.95,.95]},{id:"uranus",name:"\uCC9C\uC655\uC131",en:"URANUS",gm:5793939e9,r:25362e3,pole:[257.311,-15.175],w:[203.81,-501.1600928],color:[.62,.85,.9],rings:[38e6,51e6]},{id:"neptune",name:"\uD574\uC655\uC131",en:"NEPTUNE",gm:6836529e9,r:24622e3,pole:[299.36,43.46],w:[253.18,536.3128492],color:[.32,.45,.95]},{id:"triton",name:"\uD2B8\uB9AC\uD1A4",en:"TRITON",parent:"neptune",gm:14276e8,r:1353400,orbit:[354759e3,-5.876854],color:[.8,.75,.72]},{id:"pluto",name:"\uBA85\uC655\uC131",en:"PLUTO",gm:871e9,r:1188300,pole:[132.993,-6.163],w:[302.695,56.3625225],color:[.8,.7,.58]},{id:"charon",name:"\uCE74\uB860",en:"CHARON",parent:"pluto",gm:1058e8,r:606e3,orbit:[19591e3,6.387221],color:[.6,.58,.56]}],Xi=Object.fromEntries(lr.map(n=>[n.id,n])),Ja=(n,e)=>[n[0]-e[0],n[1]-e[1],n[2]-e[2]],Jo=(n,e)=>[n[0]+e[0],n[1]+e[1],n[2]+e[2]],Kl=(n,e)=>[n[0]*e,n[1]*e,n[2]*e];function yg(n,e){let t=n+e*Math.sin(n);for(let i=0;i<8;i++)t-=(t-e*Math.sin(t)-n)/(1-e*Math.cos(t));return t}function hp(n,e,t,i,r,s){let o=yg(s,e),a=n*(Math.cos(o)-e),c=n*Math.sqrt(1-e*e)*Math.sin(o),l=Math.cos(i),h=Math.sin(i),u=Math.cos(r),f=Math.sin(r),d=Math.cos(t),m=Math.sin(t);return[(l*u-h*f*d)*a+(-l*f-h*u*d)*c,(h*u+l*f*d)*a+(-h*f+l*u*d)*c,f*m*a+u*m*c]}function ap(n,e){let[t,i]=lp[n],r=e/vg,s=(t[0]+i[0]*r)*149597870700,o=t[1]+i[1]*r,a=(t[2]+i[2]*r)*Ai,c=(t[3]+i[3]*r)*Ai,l=(t[4]+i[4]*r)*Ai,h=(t[5]+i[5]*r)*Ai,u=((c-l)%(2*Math.PI)+3*Math.PI)%(2*Math.PI)-Math.PI;return hp(s,o,a,h,l-h,u)}function Mg(n){let e=n/Qa+1.5,t=(125.1228-.0529538083*e)*Ai,i=(318.0634+.1643573223*e)*Ai,r=(115.3654+13.0649929509*e)*Ai;return hp(3844e5,.0549,5.1454*Ai,t,i,r%(2*Math.PI))}var cp=49048695e5/(3986004418e5+49048695e5);function qi(n,e){let t=Xi[n],i=t.pole||Xi[t.parent].pole,r=t.w?(t.w[0]+t.w[1]*(e/Qa))*Ai:0,s=i[0]*Ai,o=i[1]*Ai,a=l=>{let h=Math.cos(l),u=Math.sin(l);return[1,0,0,0,h,u,0,-u,h]},c=l=>{let h=Math.cos(l),u=Math.sin(l);return[h,u,0,-u,h,0,0,0,1]};return Yl(Yl(Yl(c(r),a(Math.PI/2-o)),c(Math.PI/2+s)),a(-_g))}function Yl(n,e){let t=new Array(9);for(let i=0;i<3;i++)for(let r=0;r<3;r++)t[i*3+r]=n[i*3]*e[r]+n[i*3+1]*e[3+r]+n[i*3+2]*e[6+r];return t}var Or=(n,e)=>[n[0]*e[0]+n[1]*e[1]+n[2]*e[2],n[3]*e[0]+n[4]*e[1]+n[5]*e[2],n[6]*e[0]+n[7]*e[1]+n[8]*e[2]],Ei=(n,e)=>[n[0]*e[0]+n[3]*e[1]+n[6]*e[2],n[1]*e[0]+n[4]*e[1]+n[7]*e[2],n[2]*e[0]+n[5]*e[1]+n[8]*e[2]];function ms(n,e){if(n==="sun")return[0,0,0];if(n==="earth"||n==="moon"){let c=ap("emb",e),l=Mg(e);return n==="earth"?Ja(c,Kl(l,cp)):Jo(c,Kl(l,1-cp))}if(lp[n])return ap(n,e);let t=Xi[n],[i,r]=t.orbit,s=2*Math.PI*(e/Qa)/r+t.id.length*1.7,o=[i*Math.cos(s),i*Math.sin(s),0],a=qi(t.parent,0);return Jo(ms(t.parent,e),Ei(a,o))}function tc(n,e){return Kl(Ja(ms(n,e+30),ms(n,e-30)),1/(2*30))}function Zl(n,e,t,i,r,s,o){let a=qi(n,e),c=ms(n,e),l=tc(n,e),h=[-t*i[1],t*i[0],0];return{p:Jo(c,Ei(a,i)),v:Jo(l,Ei(a,Jo(r,h))),f:Ei(a,s),u:Ei(a,o)}}function up(n,e,t,i,r,s,o){let a=qi(n,e),c=ms(n,e),l=tc(n,e),h=Or(a,Ja(i,c)),u=Or(a,Ja(r,l));return{p:h,v:[u[0]+t*h[1],u[1]-t*h[0],u[2]],f:Or(a,s),u:Or(a,o)}}var qs=null;function jl(){return qs||(qs=(async()=>{let[n,e]=await Promise.all([fetch("data/stars.bin").then(h=>{if(!h.ok)throw new Error("stars.bin");return h.arrayBuffer()}),fetch("data/stars.json").then(h=>h.json())]),t=new Float32Array(n),i=e.count,r=e.stride,s=new Float64Array(i*3),o=new Float32Array(i),a=new Float32Array(i),c=new Float64Array(i);for(let h=0;h<i;h++)s[h*3]=t[h*r],s[h*3+1]=t[h*r+1],s[h*3+2]=t[h*r+2],o[h]=t[h*r+3],a[h]=t[h*r+4],c[h]=t[h*r+5]*6957e5;let l={};for(let[h,u]of Object.entries(e.names))l[h]={name:u[0],spect:u[1],dist:u[2]};return{n:i,pc:s,abs:o,ci:a,rad:c,names:l,PC:0x6da012f95c9e88,LY:9460730472580800}})(),qs.catch(()=>{qs=null}),qs)}var nc={Sirius:"\uC2DC\uB9AC\uC6B0\uC2A4",Canopus:"\uCE74\uB178\uD478\uC2A4",Arcturus:"\uC544\uB974\uD06C\uD22C\uB8E8\uC2A4","Rigil Kentaurus":"\uC54C\uD30C \uC13C\uD0C0\uC6B0\uB9AC",Vega:"\uBCA0\uAC00",Capella:"\uCE74\uD3A0\uB77C",Rigel:"\uB9AC\uAC94",Procyon:"\uD504\uB85C\uD0A4\uC628",Achernar:"\uC544\uCF00\uB974\uB098\uB974",Betelgeuse:"\uBCA0\uD154\uAC8C\uC6B0\uC2A4",Hadar:"\uD558\uB2E4\uB974",Altair:"\uC54C\uD0C0\uC774\uB974",Acrux:"\uC544\uD06C\uB8E9\uC2A4",Aldebaran:"\uC54C\uB370\uBC14\uB780",Spica:"\uC2A4\uD53C\uCE74",Antares:"\uC548\uD0C0\uB808\uC2A4",Pollux:"\uD3F4\uB8E9\uC2A4",Fomalhaut:"\uD3EC\uB9D0\uD558\uC6B0\uD2B8",Deneb:"\uB370\uB124\uBE0C",Mimosa:"\uBBF8\uBAA8\uC0AC",Regulus:"\uB808\uAD74\uB8E8\uC2A4",Adhara:"\uC544\uB2E4\uB77C",Castor:"\uCE74\uC2A4\uD1A0\uB974",Shaula:"\uC0E4\uC6B8\uB77C",Gacrux:"\uAC00\uD06C\uB8E9\uC2A4",Bellatrix:"\uBCA8\uB77C\uD2B8\uB9AD\uC2A4",Elnath:"\uC5D8\uB098\uC2A4",Miaplacidus:"\uBBF8\uC544\uD50C\uB77C\uD0A4\uB450\uC2A4",Alnilam:"\uC54C\uB2D0\uB78C",Alnitak:"\uC54C\uB2C8\uD0C0\uD06C",Alioth:"\uC54C\uB9AC\uC624\uC2A4",Dubhe:"\uB450\uBCA0",Mirfak:"\uBBF8\uB974\uD30C\uD06C",Polaris:"\uBD81\uADF9\uC131","Barnard's Star":"\uBC14\uB108\uB4DC \uBCC4","Proxima Centauri":"\uD504\uB85D\uC2DC\uB9C8 \uC13C\uD0C0\uC6B0\uB9AC","Wolf 359":"\uC6B8\uD504 359","Lalande 21185":"\uB784\uB791\uB4DC 21185","Luyten's Star":"\uB77C\uC704\uD134 \uBCC4","Tau Ceti":"\uD0C0\uC6B0 \uC138\uD2F0","Epsilon Eridani":"\uC5E1\uC2E4\uB860 \uC5D0\uB9AC\uB2E4\uB2C8","Kapteyn's Star":"\uCE85\uD14C\uC778 \uBCC4","Teegarden's Star":"\uD2F0\uAC00\uB4E0 \uBCC4",Mizar:"\uBBF8\uC790\uB974",Algol:"\uC54C\uACE8",Denebola:"\uB370\uB124\uBCFC\uB77C",Rasalhague:"\uB77C\uC2A4\uC54C\uD558\uAC8C"};var bg=9.80665,Ri=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2],Nn=(n,e)=>[n[0]-e[0],n[1]-e[1],n[2]-e[2]],ea=(n,e)=>[n[0]+e[0],n[1]+e[1],n[2]+e[2]],xs=(n,e)=>[n[0]*e,n[1]*e,n[2]*e],Dn=(n,e,t)=>[n[0]+e[0]*t,n[1]+e[1]*t,n[2]+e[2]*t],bn=n=>Math.hypot(n[0],n[1],n[2]),Un=n=>{let e=bn(n)||1;return[n[0]/e,n[1]/e,n[2]/e]},ta=(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],Jl=(n,e,t)=>n<e?e:n>t?t:n,vs=(n,e)=>Dn(n,e,-Ri(n,e));function ic(n,e,t){let i=Math.cos(t),r=Math.sin(t),s=ta(e,n),o=Ri(e,n);return[n[0]*i+s[0]*r+e[0]*o*(1-i),n[1]*i+s[1]*r+e[1]*o*(1-i),n[2]*i+s[2]*r+e[2]*o*(1-i)]}var wt={dot:Ri,sub:Nn,add:ea,mul:xs,madd:Dn,len:bn,norm:Un,cross:ta},si={earth:{down:26e5,up:3e6},moon:{down:1e6,up:12e5},mars:{down:15e5,up:18e5}},pp=new Set(["sun","jupiter","saturn","uranus","neptune"]),fp=n=>!pp.has(n);function Sg(n,e,t){return n==="star"?t*25:si[e]?si[e].down*.9:e==="sun"?t*25:Math.max(6e4,t*.6)}var Qo={mass:Vi.mass,thrust:Vi.engines.fusionVac,fa:Vi.faAccel*bg},gi={charge:2.2,drop:.7,k:1.6,tauUp:.9,tauDown:.45,min:2e4,exit:3e3};function _s(n){let e={};for(let t of lr)e[t.id]={b:t,p:ms(t.id,n),v:tc(t.id,n)};return e}function mp({t:n,p:e,v:t,f:i,u:r,thr:s=.3,fa:o=!0,target:a=null}){let c=Un(i),l=Un(vs(r,c)),h={t:n,p:e.slice(),v:t.slice(),f:c,u:l,w:[0,0,0],thr:s,fa:o,align:!1,brake:!1,warp:{state:"idle",t:0,speed:0},landed:null,crashT:0,crashAt:null,refId:"sun",alt:0,vrel:[0,0,0],speed:0,near:null,threat:null,target:a,lastSnap:null,tgt:null};return h.lastSnap=_s(n),gs(h,h.lastSnap,null),h.armed=!(si[h.refId]&&h.alt<si[h.refId].down),h}function gp(n,e,t){let i=n.target;if(!i)return null;if(i.kind==="body"){let s=e[i.id];return{p:s.p,v:s.v,r:s.b.r,name:s.b.name,gm:s.b.gm}}if(!t)return null;let r=i.i;return{p:[t.pc[r*3]*0x6da012f95c9e88,t.pc[r*3+1]*0x6da012f95c9e88,t.pc[r*3+2]*0x6da012f95c9e88],v:[0,0,0],r:t.rad[r],name:i.name}}function xp(n,e,t){let i=null;for(let r in e){let s=e[r],o=bn(Nn(n,s.p))-s.b.r;(!i||o<i.d)&&(i={kind:"body",id:r,d:o,r:s.b.r})}if(t){let r=n[0]/0x6da012f95c9e88,s=n[1]/0x6da012f95c9e88,o=n[2]/0x6da012f95c9e88,a=t.pc,c=-1,l=1/0;for(let u=0,f=t.n;u<f;u++){let d=a[u*3]-r,m=a[u*3+1]-s,x=a[u*3+2]-o,g=d*d+m*m+x*x;g<l&&(l=g,c=u)}let h=Math.sqrt(l)*0x6da012f95c9e88-t.rad[c];c>=0&&h<i.d&&(i={kind:"star",i:c,d:h,r:t.rad[c]})}return i}function rc(n,e,t,i,r){let s=null,o=(a,c,l)=>{let h=Nn(n,a),u=Ri(h,e),f=Ri(h,h)-c*c;if(f<0){s={s:0,...l};return}let d=u*u-f;if(d<0)return;let m=-u-Math.sqrt(d);m>=0&&m<=t&&(!s||m<s.s)&&(s={s:m,...l})};for(let a in i)o(i[a].p,i[a].b.r,{kind:"body",id:a,name:i[a].b.name});if(r&&t>1e9){let a=r.pc,c=Dn(n,e,t/2),l=t/2+1e12,h=c[0]/0x6da012f95c9e88,u=c[1]/0x6da012f95c9e88,f=c[2]/0x6da012f95c9e88,d=(l/0x6da012f95c9e88)**2;for(let m=0,x=r.n;m<x;m++){let g=a[m*3]-h,p=a[m*3+1]-u,y=a[m*3+2]-f;g*g+p*p+y*y<d&&o([a[m*3]*0x6da012f95c9e88,a[m*3+1]*0x6da012f95c9e88,a[m*3+2]*0x6da012f95c9e88],r.rad[m],{kind:"star",i:m,name:r.names[m]?nc[r.names[m].name]||r.names[m].name:"\uC774\uB984 \uC5C6\uB294 \uBCC4"})}}return s}function Ql(n,e){let t="sun",i=1/0;for(let r in e){if(r==="sun")continue;let s=e[r],o=e[s.b.parent||"sun"],a=bn(Nn(s.p,o.p))*Math.pow(s.b.gm/o.b.gm,.4);a<i&&bn(Nn(n,s.p))<Math.max(a,s.b.r*1.5)&&(t=r,i=a)}return t}function wg(n,e){let t=[0,0,0];for(let i in e){let r=e[i],s=Nn(r.p,n),o=Ri(s,s),a=Math.sqrt(o);a<r.b.r*.5||(t=Dn(t,s,r.b.gm/(o*a)))}return t}function vp(n,e,t,i={}){let r=[];if(t<=0)return r;let s=i.stars||null;n.t+=t;let o=_s(n.t);if(n.lastSnap=o,n.crashT>0)return n.crashT-=t,n.crashT<=0&&Ag(n,o),gs(n,o,s),r;e.thrSet!=null&&(n.thr=Jl(e.thrSet,0,1)),n.thr=Jl(n.thr+((e.thrUp||0)-(e.thrDown||0))*.5*t,0,1),n.brake=!!e.brake,e.faToggle&&(n.fa=!n.fa,r.push(["toast",n.fa?"\uBE44\uD589 \uBCF4\uC870 \uCF2C \xB7 \uAE30\uC218 \uBC29\uD5A5\uC73C\uB85C \uB0A0\uC544\uAC00\uC694":"\uBE44\uD589 \uBCF4\uC870 \uB054 \xB7 \uC21C\uC218 \uB274\uD134 \uBE44\uD589"])),e.apToggle&&(n.align=!n.align,r.push(["toast",n.align?n.target?"\uC790\uB3D9 \uC815\uB82C \xB7 \uBAA9\uD45C \uCABD\uC73C\uB85C \uAE30\uC218\uB97C \uB3CC\uB824\uC694":"\uC790\uB3D9 \uC815\uB82C \xB7 \uC9C4\uD589 \uBC29\uD5A5\uC73C\uB85C":"\uC790\uB3D9 \uC815\uB82C \uD574\uC81C"]));let a=n.warp;if(e.overdrive)if(n.landed)r.push(["toast","\uC774\uB959\uD55C \uB4A4\uC5D0 \uC6CC\uD504\uD560 \uC218 \uC788\uC5B4\uC694"]);else if(a.state==="idle"){let y=n.near;y&&y.d<Math.max(2e4,y.r*.012)?r.push(["toast","\uD45C\uBA74\uC5D0 \uB108\uBB34 \uAC00\uAE4C\uC6CC\uC694 \xB7 \uB354 \uBA40\uC5B4\uC9C4 \uB4A4 \uC6CC\uD504\uD558\uC138\uC694"]):(a.state="charge",a.t=0,n.target&&(n.align=!0),r.push(["warpCharge"]))}else a.state==="charge"?(a.state="idle",a.t=0,r.push(["toast","\uC6CC\uD504 \uCDE8\uC18C"])):a.state==="on"&&(a.state="drop",a.t=0,r.push(["warpDrop"]));let c=a.state==="on",l=e.pitch*(c?.55:.9),h=e.steer*(c?1:1.6),u=0,f=gp(n,o,s);if(n.align&&!n.landed){let y=null;if(f?y=Un(Nn(f.p,n.p)):bn(n.vrel)>5&&(y=Un(n.vrel)),y){let w=ta(n.f,n.u),_=Math.acos(Jl(Ri(n.f,y),-1,1));n.alignErr=_;let R=Un(ta(n.f,y)),A=Math.min(1.2,_*2.2);Math.abs(e.pitch)>.05||Math.abs(e.steer)>.05||(l=Ri(R,w)*A,u=-Ri(R,n.u)*A,h=0),_<.004&&a.state==="idle"&&n.alignMsg!==!0&&(n.alignMsg=!0,r.push(["aligned"])),_>.02&&(n.alignMsg=!1)}}let d=Math.min(1,t*5);if(n.w=[n.w[0]+(h-n.w[0])*d,n.w[1]+(l-n.w[1])*d,n.w[2]+(u-n.w[2])*d],!n.landed){let y=Un(ta(n.f,n.u)),w=ic(n.f,y,n.w[1]*t),_=ic(n.u,y,n.w[1]*t);w=ic(w,_,-n.w[2]*t),_=ic(_,w,n.w[0]*t),n.f=Un(w),n.u=Un(vs(_,n.f))}function m(y,w,_,R,A){let E=Nn(y,_),U=bn(E);if(!A||!(U>0))return[...R];let S=[E[0]/U,E[1]/U,E[2]/U],M=Dn(w,S,-Ri(w,S));bn(M)<.001&&(M=Math.abs(S[2])<.9?[-S[1],S[0],0]:[0,-S[2],S[1]]);let O=bn(M);return Dn(R,[M[0]/O,M[1]/O,M[2]/O],Math.sqrt(A/U))}if(a.state==="charge"){a.t+=t,f&&n.align&&(n.alignErr==null||n.alignErr>.01)&&(a.t=Math.min(a.t,gi.charge-.05));let y=null;if(a.t>=gi.charge&&f){let w=bn(Nn(f.p,n.p))-f.r,_=rc(n.p,n.f,Math.max(0,w),o,null);_&&!(n.target.kind==="body"&&_.id===n.target.id)&&(y=_)}y?(a.state="idle",a.t=0,r.push(["toast",`${eh(y)}\uC5D0 \uAC00\uB824\uC11C ${f.name}${Tg(f.name)} \uBC14\uB85C \uAC08 \uC218 \uC5C6\uC5B4\uC694 \xB7 \uC606\uC73C\uB85C \uBE44\uCF1C\uB09C \uB4A4 \uB2E4\uC2DC \uC6CC\uD504\uD558\uC138\uC694`])):a.t>=gi.charge&&(a.state="on",a.t=0,a.speed=Math.max(gi.min,bn(n.vrel)),n.landed=null,r.push(["warpOn"]))}if(a.state==="on"||a.state==="drop"){a.t+=t;let y=xp(n.p,o,s);n.near=y;let w=a.state==="drop"?0:Math.max(gi.min,gi.k*Math.max(y.d,1e3)*(.4+.6*n.thr)),_=w>a.speed?gi.tauUp:gi.tauDown;a.speed+=(w-a.speed)*(1-Math.exp(-t/(a.state==="drop"?.18:_)));let R=a.speed*t,A=rc(n.p,n.f,R,o,s);if(f&&a.state==="on"){let E=Nn(f.p,n.p),U=bn(E)-f.r,S=Sg(n.target.kind,n.target.id,f.r);if(U-R<S&&Ri(E,n.f)>0&&(!A||A.s>U-S))return n.p=Dn(n.p,n.f,Math.max(0,U-S)),n.v=m(n.p,n.f,f.p,f.v,f.gm||0),a.state="idle",a.speed=0,a.t=0,n.armed=!0,r.push(["arrive",n.target.name||f.name,n.target.kind!=="body"?"":si[n.target.id]?"handoff":fp(n.target.id)?"land":""]),n.align=!1,n.alignMsg=!0,gs(n,o,s),r}if(A)return n.p=Dn(n.p,n.f,A.s),a.state="idle",a.speed=0,dp(n,r,`\uC6CC\uD504 \uC911 ${eh(A,s)}\uC5D0 \uCDA9\uB3CC\uD588\uC5B4\uC694`,A,o,s),gs(n,o,s),r;if(n.p=Dn(n.p,n.f,R),a.state==="drop"&&(a.t>=gi.drop||a.speed<gi.exit*2)){let E=o[Ql(n.p,o)];n.v=m(n.p,n.f,E.p,E.v,E.b.gm),a.state="idle",a.speed=0,a.t=0,n.armed=!0,r.push(["dropped"])}else{let E=o[Ql(n.p,o)];n.v=Dn(E.v,n.f,Math.min(a.speed,299792458*.999))}return gs(n,o,s),r}if(n.landed){let y=n.landed,w=o[y.id],_=qi(y.id,n.t);if(n.p=ea(w.p,Ei(_,y.off)),n.v=w.v.slice(),n.thr>.25||e.pitch>.3)n.landed=null,n.v=Dn(w.v,Un(Ei(_,y.off)),6),r.push(["takeoff"]);else return n.f=Un(Ei(_,y.f)),n.u=Un(Ei(_,y.u)),gs(n,o,s),r}let x=Math.max(1,Math.ceil(t/.02)),g=t/x;for(let y=0;y<x;y++){let w=wg(n.p,o),_=o[n.refId]||o.sun,R=Nn(n.v,_.v),A=ea(w,xs(n.f,n.thr*Qo.thrust/Qo.mass));if(n.brake){let M=bn(R);M>.05&&(A=Dn(A,R,-Math.min(Qo.fa,M/g)/M)),A=Dn(A,w,-1)}else if(n.fa&&n.thr>.04){let M=Ri(R,n.f),O=Dn(R,n.f,-Math.max(0,M)),L=Dn(xs(O,-.9),vs(w,n.f),-1),P=bn(L);P>Qo.fa&&(L=xs(L,Qo.fa/P)),A=ea(A,L)}n.v=Dn(n.v,A,g);let E=xs(n.v,g),U=bn(E),S=U>0?rc(n.p,xs(E,1/U),U+2,o,null):null;if(S){let M=o[S.id],O=Nn(n.v,M.v),L=bn(O);if(n.p=Dn(n.p,E,Math.max(0,(S.s-2)/U)),fp(S.id)&&L<40){let P=qi(S.id,n.t),k=Un(Nn(n.p,M.p));n.p=Dn(M.p,k,M.b.r+2.2);let B=k,V=Un(vs(n.f,B));n.f=bn(vs(n.f,B))>.05?V:Un(vs(n.u,B)),n.u=B,n.landed={id:S.id,off:Or(P,Nn(n.p,M.p)),f:Or(P,n.f),u:Or(P,n.u)},n.v=M.v.slice(),n.w=[0,0,0],r.push(["land",{name:M.b.name,kmh:L*3.6}]);break}dp(n,r,S.id==="sun"?"\uD0DC\uC591\uC73C\uB85C \uB5A8\uC5B4\uC84C\uC5B4\uC694":pp.has(S.id)?`${M.b.name}\uC758 \uB300\uAE30 \uC18D\uC73C\uB85C \uAC00\uB77C\uC549\uC558\uC5B4\uC694`:`${M.b.name}\uC5D0 ${Math.round(L)} m/s\uB85C \uBD80\uB52A\uD614\uC5B4\uC694`,S,o,null);break}n.p=ea(n.p,E)}gs(n,o,s);let p=si[n.refId];return p&&!n.armed&&n.alt>p.down*1.05&&(n.armed=!0),p&&!n.crashT&&n.alt<p.down&&(n.armed||n.warp.state==="idle")&&r.push(["handoff",n.refId]),r}function Tg(n){let e=n.charCodeAt(n.length-1)-44032;if(e<0||e>11171)return"(\uC73C)\uB85C";let t=e%28;return t===0||t===8?"\uB85C":"\uC73C\uB85C"}function eh(n){return n.kind==="body"?Xi[n.id].name:n.name}function dp(n,e,t,i,r,s){n.crashT=3;let o=r.sun.p,a=r.sun.b.r,c=r.sun.v,l="sun",h=!1;if(i&&i.kind==="body")o=r[i.id].p,a=r[i.id].b.r,c=r[i.id].v,l=i.id;else if(i&&i.kind==="star"&&s){let u=i.i;o=[s.pc[u*3]*0x6da012f95c9e88,s.pc[u*3+1]*0x6da012f95c9e88,s.pc[u*3+2]*0x6da012f95c9e88],a=s.rad[u],c=[0,0,0],h=!0}n.crashAt={c:o,r:a,v:c,id:l,star:h},n.align=!1,n.warp={state:"idle",t:0,speed:0},e.push(["crash",t])}function Ag(n,e){let t=n.crashAt||{c:e.sun.p,r:e.sun.b.r,v:e.sun.v,id:"sun"},i=t.star?t.c:e[t.id].p,r=t.star?t.v:e[t.id].v,s=Un(Nn(n.p,t.c)),o=si[t.id]&&!t.star?t.r+si[t.id].up*1.3:t.r*(t.star||t.id==="sun"?30:3)+5e4;n.p=Dn(i,s,o),n.v=r.slice(),n.f=xs(s,-1),n.u=Un(vs(Math.abs(s[2])<.9?[0,0,1]:[1,0,0],n.f)),n.w=[0,0,0],n.thr=0,n.warp={state:"idle",t:0,speed:0},n.landed=null,n.crashAt=null}function gs(n,e,t){n.refId=Ql(n.p,e);let i=e[n.refId];n.vrel=Nn(n.v,i.v),n.alt=bn(Nn(n.p,i.p))-i.b.r,n.speed=n.warp.state==="on"||n.warp.state==="drop"?n.warp.speed:bn(n.vrel),n.warp.state==="on"||n.warp.state==="drop"||(n.near=xp(n.p,e,t));let r=n.warp.state==="on"?n.f:bn(n.vrel)>1?Un(n.vrel):null;if(n.threat=null,r&&!n.landed){let o=rc(n.p,r,n.speed*8,e,n.warp.state==="on"?t:null);if(o&&o.s>0){let a=n.target,c=!!a&&a.kind===o.kind&&(o.kind==="body"?o.id===a.id:o.i===a.i);c&&n.warp.state==="on"||(n.threat={name:eh(o),tti:o.s/Math.max(1,n.speed),target:c})}}let s=gp(n,e,t);n.tgt=s?{dist:bn(Nn(s.p,n.p))-s.r,dir:Un(Nn(s.p,n.p)),name:n.target.name||s.name}:null}var qu="170";var Eg=0,_p=1,Rg=2;var Bm=1,Cg=2,xr=3,nr=0,$n=1,hi=2,$r=0,mo=1,ir=2,yp=3,Mp=4,Ig=5,Es=100,Pg=101,Lg=102,Dg=103,Ug=104,Ng=200,Og=201,Fg=202,kg=203,Uh=204,Nh=205,Bg=206,zg=207,Hg=208,Vg=209,Gg=210,Wg=211,Xg=212,qg=213,$g=214,Oh=0,Fh=1,kh=2,_o=3,Bh=4,zh=5,Hh=6,Vh=7,zm=0,Yg=1,Kg=2,Yr=0,Zg=1,jg=2,Jg=3,$u=4,Qg=5,ex=6,tx=7,bp="attached",nx="detached",Hm=300,yo=301,Mo=302,Gh=303,Wh=304,ul=306,Cs=1e3,_r=1001,_a=1002,ni=1003,Yu=1004;var fo=1005;var ui=1006,ma=1007;var tr=1008;var br=1009,Vm=1010,Gm=1011,ya=1012,Ku=1013,Is=1014,ji=1015,ks=1016,Zu=1017,ju=1018,bo=1020,Wm=35902,Xm=1021,qm=1022,Ii=1023,$m=1024,Ym=1025,go=1026,So=1027,Ju=1028,Qu=1029,Km=1030,ef=1031;var tf=1033,Nc=33776,Oc=33777,Fc=33778,kc=33779,Xh=35840,qh=35841,$h=35842,Yh=35843,Kh=36196,Zh=37492,jh=37496,Jh=37808,Qh=37809,eu=37810,tu=37811,nu=37812,iu=37813,ru=37814,su=37815,ou=37816,au=37817,cu=37818,lu=37819,hu=37820,uu=37821,Bc=36492,fu=36494,du=36495,Zm=36283,pu=36284,mu=36285,gu=36286;var wo=2300,To=2301,th=2302,Sp=2400,wp=2401,Tp=2402,ix=2500;var jm=0,fl=1,Ra=2,rx=3200,sx=3201;var Jm=0,ox=1,Wr="",xn="srgb",ii="srgb-linear",dl="linear",rn="srgb";var $s=7680;var Ap=519,ax=512,cx=513,lx=514,Qm=515,hx=516,ux=517,fx=518,dx=519,xu=35044,rr=35048;var Ep="300 es",yr=2e3,zc=2001,Kr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Qn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Rp=1234567,ga=Math.PI/180,Ao=180/Math.PI;function Ji(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Qn[n&255]+Qn[n>>8&255]+Qn[n>>16&255]+Qn[n>>24&255]+"-"+Qn[e&255]+Qn[e>>8&255]+"-"+Qn[e>>16&15|64]+Qn[e>>24&255]+"-"+Qn[t&63|128]+Qn[t>>8&255]+"-"+Qn[t>>16&255]+Qn[t>>24&255]+Qn[i&255]+Qn[i>>8&255]+Qn[i>>16&255]+Qn[i>>24&255]).toLowerCase()}function ti(n,e,t){return Math.max(e,Math.min(t,n))}function nf(n,e){return(n%e+e)%e}function px(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function mx(n,e,t){return n!==e?(t-n)/(e-n):0}function xa(n,e,t){return(1-t)*n+t*e}function gx(n,e,t,i){return xa(n,e,1-Math.exp(-t*i))}function xx(n,e=1){return e-Math.abs(nf(n,e*2)-e)}function vx(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function _x(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function yx(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Mx(n,e){return n+Math.random()*(e-n)}function bx(n){return n*(.5-Math.random())}function Sx(n){n!==void 0&&(Rp=n);let e=Rp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function wx(n){return n*ga}function Tx(n){return n*Ao}function Ax(n){return(n&n-1)===0&&n!==0}function Ex(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Rx(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Cx(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+i)/2),h=o((e+i)/2),u=s((e-i)/2),f=o((e-i)/2),d=s((i-e)/2),m=o((i-e)/2);switch(r){case"XYX":n.set(a*h,c*u,c*f,a*l);break;case"YZY":n.set(c*f,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*f,a*h,a*l);break;case"XZX":n.set(a*h,c*m,c*d,a*l);break;case"YXY":n.set(c*d,a*h,c*m,a*l);break;case"ZYZ":n.set(c*m,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Zi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function en(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var e0={DEG2RAD:ga,RAD2DEG:Ao,generateUUID:Ji,clamp:ti,euclideanModulo:nf,mapLinear:px,inverseLerp:mx,lerp:xa,damp:gx,pingpong:xx,smoothstep:vx,smootherstep:_x,randInt:yx,randFloat:Mx,randFloatSpread:bx,seededRandom:Sx,degToRad:wx,radToDeg:Tx,isPowerOfTwo:Ax,ceilPowerOfTwo:Ex,floorPowerOfTwo:Rx,setQuaternionFromProperEuler:Cx,normalize:en,denormalize:Zi},xt=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ti(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},At=class n{constructor(e,t,i,r,s,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],m=i[8],x=r[0],g=r[3],p=r[6],y=r[1],w=r[4],_=r[7],R=r[2],A=r[5],E=r[8];return s[0]=o*x+a*y+c*R,s[3]=o*g+a*w+c*A,s[6]=o*p+a*_+c*E,s[1]=l*x+h*y+u*R,s[4]=l*g+h*w+u*A,s[7]=l*p+h*_+u*E,s[2]=f*x+d*y+m*R,s[5]=f*g+d*w+m*A,s[8]=f*p+d*_+m*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*s*h+i*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*s,d=l*s-o*c,m=t*u+i*f+r*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(r*l-h*i)*x,e[2]=(a*i-r*o)*x,e[3]=f*x,e[4]=(h*t-r*c)*x,e[5]=(r*s-a*t)*x,e[6]=d*x,e[7]=(i*c-l*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(nh.makeScale(e,t)),this}rotate(e){return this.premultiply(nh.makeRotation(-e)),this}translate(e,t){return this.premultiply(nh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},nh=new At;function t0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ma(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ix(){let n=Ma("canvas");return n.style.display="block",n}var Cp={};function da(n){n in Cp||(Cp[n]=!0,console.warn(n))}function Px(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function Lx(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Dx(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Ot={enabled:!0,workingColorSpace:ii,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===rn&&(n.r=Mr(n.r),n.g=Mr(n.g),n.b=Mr(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===rn&&(n.r=xo(n.r),n.g=xo(n.g),n.b=xo(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Wr?dl:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Mr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function xo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ip=[.64,.33,.3,.6,.15,.06],Pp=[.2126,.7152,.0722],Lp=[.3127,.329],Dp=new At().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Up=new At().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ot.define({[ii]:{primaries:Ip,whitePoint:Lp,transfer:dl,toXYZ:Dp,fromXYZ:Up,luminanceCoefficients:Pp,workingColorSpaceConfig:{unpackColorSpace:xn},outputColorSpaceConfig:{drawingBufferColorSpace:xn}},[xn]:{primaries:Ip,whitePoint:Lp,transfer:rn,toXYZ:Dp,fromXYZ:Up,luminanceCoefficients:Pp,outputColorSpaceConfig:{drawingBufferColorSpace:xn}}});var Ys,vu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ys===void 0&&(Ys=Ma("canvas")),Ys.width=e.width,Ys.height=e.height;let i=Ys.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Ys}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ma("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Mr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Mr(t[i]/255)*255):t[i]=Mr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ux=0,Hc=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ux++}),this.uuid=Ji(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(ih(r[o].image)):s.push(ih(r[o]))}else s=ih(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function ih(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?vu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Nx=0,Yn=class n extends Kr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=_r,r=_r,s=ui,o=tr,a=Ii,c=br,l=n.DEFAULT_ANISOTROPY,h=Wr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nx++}),this.uuid=Ji(),this.name="",this.source=new Hc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new At,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Cs:e.x=e.x-Math.floor(e.x);break;case _r:e.x=e.x<0?0:1;break;case _a:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Cs:e.y=e.y-Math.floor(e.y);break;case _r:e.y=e.y<0?0:1;break;case _a:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yn.DEFAULT_IMAGE=null;Yn.DEFAULT_MAPPING=Hm;Yn.DEFAULT_ANISOTROPY=1;var Zt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,_=(d+1)/2,R=(p+1)/2,A=(h+f)/4,E=(u+x)/4,U=(m+g)/4;return w>_&&w>R?w<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(w),r=A/i,s=E/i):_>R?_<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),i=A/r,s=U/r):R<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(R),i=E/s,r=U/s),this.set(i,r,s,t),this}let y=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_u=class extends Kr{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Zt(0,0,e,t),this.scissorTest=!1,this.viewport=new Zt(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ui,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new Yn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Hc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qi=class extends _u{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Vc=class extends Yn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=ni,this.minFilter=ni,this.wrapR=_r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var yu=class extends Yn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=ni,this.minFilter=ni,this.wrapR=_r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var On=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],h=i[r+2],u=i[r+3],f=s[o+0],d=s[o+1],m=s[o+2],x=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=x;return}if(u!==x||c!==f||l!==d||h!==m){let g=1-a,p=c*f+l*d+h*m+u*x,y=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){let R=Math.sqrt(w),A=Math.atan2(R,p*y);g=Math.sin(g*A)/R,a=Math.sin(a*A)/R}let _=a*y;if(c=c*g+f*_,l=l*g+d*_,h=h*g+m*_,u=u*g+x*_,g===1-a){let R=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=R,l*=R,h*=R,u*=R}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],h=i[r+3],u=s[o],f=s[o+1],d=s[o+2],m=s[o+3];return e[t]=a*m+h*u+c*d-l*f,e[t+1]=c*m+h*f+l*u-a*d,e[t+2]=l*m+h*d+a*f-c*u,e[t+3]=h*m-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(r/2),u=a(s/2),f=c(i/2),d=c(r/2),m=c(s/2);switch(o){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(s-l)*d,this._z=(o-r)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(s-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-r)/d,this._x=(s+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ti(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-i*l,this._z=s*h+o*l+i*c-r*a,this._w=o*h-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=r*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Np.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Np.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),h=2*(a*t-s*r),u=2*(s*i-o*t);return this.x=t+c*l+o*u-a*h,this.y=i+c*h+a*l-s*u,this.z=r+c*u+s*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return rh.copy(this).projectOnVector(e),this.sub(rh)}reflect(e){return this.sub(rh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ti(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rh=new K,Np=new On,Li=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint($i.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint($i.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=$i.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,$i):$i.fromBufferAttribute(s,o),$i.applyMatrix4(e.matrixWorld),this.expandByPoint($i);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),sc.copy(i.boundingBox)),sc.applyMatrix4(e.matrixWorld),this.union(sc)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,$i),$i.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(na),oc.subVectors(this.max,na),Ks.subVectors(e.a,na),Zs.subVectors(e.b,na),js.subVectors(e.c,na),kr.subVectors(Zs,Ks),Br.subVectors(js,Zs),ys.subVectors(Ks,js);let t=[0,-kr.z,kr.y,0,-Br.z,Br.y,0,-ys.z,ys.y,kr.z,0,-kr.x,Br.z,0,-Br.x,ys.z,0,-ys.x,-kr.y,kr.x,0,-Br.y,Br.x,0,-ys.y,ys.x,0];return!sh(t,Ks,Zs,js,oc)||(t=[1,0,0,0,1,0,0,0,1],!sh(t,Ks,Zs,js,oc))?!1:(ac.crossVectors(kr,Br),t=[ac.x,ac.y,ac.z],sh(t,Ks,Zs,js,oc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$i).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($i).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ur[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ur[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ur[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ur[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ur[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ur[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ur[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ur[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ur),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ur=[new K,new K,new K,new K,new K,new K,new K,new K],$i=new K,sc=new Li,Ks=new K,Zs=new K,js=new K,kr=new K,Br=new K,ys=new K,na=new K,oc=new K,ac=new K,Ms=new K;function sh(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Ms.fromArray(n,s);let a=r.x*Math.abs(Ms.x)+r.y*Math.abs(Ms.y)+r.z*Math.abs(Ms.z),c=e.dot(Ms),l=t.dot(Ms),h=i.dot(Ms);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Ox=new Li,ia=new K,oh=new K,_i=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Ox.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ia.subVectors(e,this.center);let t=ia.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ia,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(oh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ia.copy(e.center).add(oh)),this.expandByPoint(ia.copy(e.center).sub(oh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},fr=new K,ah=new K,cc=new K,zr=new K,ch=new K,lc=new K,lh=new K,Eo=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fr.copy(this.origin).addScaledVector(this.direction,t),fr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){ah.copy(e).add(t).multiplyScalar(.5),cc.copy(t).sub(e).normalize(),zr.copy(this.origin).sub(ah);let s=e.distanceTo(t)*.5,o=-this.direction.dot(cc),a=zr.dot(this.direction),c=-zr.dot(cc),l=zr.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*c-a,f=o*a-c,m=s*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-s,-c),s),d=f*(f+2*c)+l):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ah).addScaledVector(cc,f),d}intersectSphere(e,t){fr.subVectors(e.center,this.origin);let i=fr.dot(this.direction),r=fr.dot(fr)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),h>=0?(s=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,fr)!==null}intersectTriangle(e,t,i,r,s){ch.subVectors(t,e),lc.subVectors(i,e),lh.crossVectors(ch,lc);let o=this.direction.dot(lh),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;zr.subVectors(this.origin,e);let c=a*this.direction.dot(lc.crossVectors(zr,lc));if(c<0)return null;let l=a*this.direction.dot(ch.cross(zr));if(l<0||c+l>o)return null;let h=-a*zr.dot(lh);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yt=class n{constructor(e,t,i,r,s,o,a,c,l,h,u,f,d,m,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,h,u,f,d,m,x,g)}set(e,t,i,r,s,o,a,c,l,h,u,f,d,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Js.setFromMatrixColumn(e,0).length(),s=1/Js.setFromMatrixColumn(e,1).length(),o=1/Js.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let f=o*h,d=o*u,m=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+m*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=m+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,m=l*h,x=l*u;t[0]=f+x*a,t[4]=m*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,m=l*h,x=l*u;t[0]=f-x*a,t[4]=-o*u,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,m=a*h,x=a*u;t[0]=c*h,t[4]=m*l-d,t[8]=f*l+x,t[1]=c*u,t[5]=x*l+f,t[9]=d*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=x-f*u,t[8]=m*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+m,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*c,d=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Fx,e,kx)}lookAt(e,t,i){let r=this.elements;return xi.subVectors(e,t),xi.lengthSq()===0&&(xi.z=1),xi.normalize(),Hr.crossVectors(i,xi),Hr.lengthSq()===0&&(Math.abs(i.z)===1?xi.x+=1e-4:xi.z+=1e-4,xi.normalize(),Hr.crossVectors(i,xi)),Hr.normalize(),hc.crossVectors(xi,Hr),r[0]=Hr.x,r[4]=hc.x,r[8]=xi.x,r[1]=Hr.y,r[5]=hc.y,r[9]=xi.y,r[2]=Hr.z,r[6]=hc.z,r[10]=xi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],m=i[2],x=i[6],g=i[10],p=i[14],y=i[3],w=i[7],_=i[11],R=i[15],A=r[0],E=r[4],U=r[8],S=r[12],M=r[1],O=r[5],L=r[9],P=r[13],k=r[2],B=r[6],V=r[10],ee=r[14],W=r[3],oe=r[7],N=r[11],z=r[15];return s[0]=o*A+a*M+c*k+l*W,s[4]=o*E+a*O+c*B+l*oe,s[8]=o*U+a*L+c*V+l*N,s[12]=o*S+a*P+c*ee+l*z,s[1]=h*A+u*M+f*k+d*W,s[5]=h*E+u*O+f*B+d*oe,s[9]=h*U+u*L+f*V+d*N,s[13]=h*S+u*P+f*ee+d*z,s[2]=m*A+x*M+g*k+p*W,s[6]=m*E+x*O+g*B+p*oe,s[10]=m*U+x*L+g*V+p*N,s[14]=m*S+x*P+g*ee+p*z,s[3]=y*A+w*M+_*k+R*W,s[7]=y*E+w*O+_*B+R*oe,s[11]=y*U+w*L+_*V+R*N,s[15]=y*S+w*P+_*ee+R*z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+s*c*u-r*l*u-s*a*f+i*l*f+r*a*d-i*c*d)+x*(+t*c*d-t*l*f+s*o*f-r*o*d+r*l*h-s*c*h)+g*(+t*l*u-t*a*d-s*o*u+i*o*d+s*a*h-i*l*h)+p*(-r*a*h-t*c*u+t*a*f+r*o*u-i*o*f+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],x=e[13],g=e[14],p=e[15],y=u*g*l-x*f*l+x*c*d-a*g*d-u*c*p+a*f*p,w=m*f*l-h*g*l-m*c*d+o*g*d+h*c*p-o*f*p,_=h*x*l-m*u*l+m*a*d-o*x*d-h*a*p+o*u*p,R=m*u*c-h*x*c-m*a*f+o*x*f+h*a*g-o*u*g,A=t*y+i*w+r*_+s*R;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/A;return e[0]=y*E,e[1]=(x*f*s-u*g*s-x*r*d+i*g*d+u*r*p-i*f*p)*E,e[2]=(a*g*s-x*c*s+x*r*l-i*g*l-a*r*p+i*c*p)*E,e[3]=(u*c*s-a*f*s-u*r*l+i*f*l+a*r*d-i*c*d)*E,e[4]=w*E,e[5]=(h*g*s-m*f*s+m*r*d-t*g*d-h*r*p+t*f*p)*E,e[6]=(m*c*s-o*g*s-m*r*l+t*g*l+o*r*p-t*c*p)*E,e[7]=(o*f*s-h*c*s+h*r*l-t*f*l-o*r*d+t*c*d)*E,e[8]=_*E,e[9]=(m*u*s-h*x*s-m*i*d+t*x*d+h*i*p-t*u*p)*E,e[10]=(o*x*s-m*a*s+m*i*l-t*x*l-o*i*p+t*a*p)*E,e[11]=(h*a*s-o*u*s-h*i*l+t*u*l+o*i*d-t*a*d)*E,e[12]=R*E,e[13]=(h*x*r-m*u*r+m*i*f-t*x*f-h*i*g+t*u*g)*E,e[14]=(m*a*r-o*x*r-m*i*c+t*x*c+o*i*g-t*a*g)*E,e[15]=(o*u*r-h*a*r+h*i*c-t*u*c-o*i*f+t*a*f)*E,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,h=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+i,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,h=o+o,u=a+a,f=s*l,d=s*h,m=s*u,x=o*h,g=o*u,p=a*u,y=c*l,w=c*h,_=c*u,R=i.x,A=i.y,E=i.z;return r[0]=(1-(x+p))*R,r[1]=(d+_)*R,r[2]=(m-w)*R,r[3]=0,r[4]=(d-_)*A,r[5]=(1-(f+p))*A,r[6]=(g+y)*A,r[7]=0,r[8]=(m+w)*E,r[9]=(g-y)*E,r[10]=(1-(f+x))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=Js.set(r[0],r[1],r[2]).length(),o=Js.set(r[4],r[5],r[6]).length(),a=Js.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Yi.copy(this);let l=1/s,h=1/o,u=1/a;return Yi.elements[0]*=l,Yi.elements[1]*=l,Yi.elements[2]*=l,Yi.elements[4]*=h,Yi.elements[5]*=h,Yi.elements[6]*=h,Yi.elements[8]*=u,Yi.elements[9]*=u,Yi.elements[10]*=u,t.setFromRotationMatrix(Yi),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=yr){let c=this.elements,l=2*s/(t-e),h=2*s/(i-r),u=(t+e)/(t-e),f=(i+r)/(i-r),d,m;if(a===yr)d=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(a===zc)d=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=yr){let c=this.elements,l=1/(t-e),h=1/(i-r),u=1/(o-s),f=(t+e)*l,d=(i+r)*h,m,x;if(a===yr)m=(o+s)*u,x=-2*u;else if(a===zc)m=s*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Js=new K,Yi=new yt,Fx=new K(0,0,0),kx=new K(1,1,1),Hr=new K,hc=new K,xi=new K,Op=new yt,Fp=new On,Di=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],u=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(ti(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ti(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ti(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ti(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ti(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ti(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Op.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Op,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fp.setFromEuler(this),this.setFromQuaternion(Fp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Di.DEFAULT_ORDER="XYZ";var Gc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Bx=0,kp=new K,Qs=new On,dr=new yt,uc=new K,ra=new K,zx=new K,Hx=new On,Bp=new K(1,0,0),zp=new K(0,1,0),Hp=new K(0,0,1),Vp={type:"added"},Vx={type:"removed"},eo={type:"childadded",child:null},hh={type:"childremoved",child:null},mn=class n extends Kr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bx++}),this.uuid=Ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new K,t=new Di,i=new On,r=new K(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new yt},normalMatrix:{value:new At}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qs.setFromAxisAngle(e,t),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(e,t){return Qs.setFromAxisAngle(e,t),this.quaternion.premultiply(Qs),this}rotateX(e){return this.rotateOnAxis(Bp,e)}rotateY(e){return this.rotateOnAxis(zp,e)}rotateZ(e){return this.rotateOnAxis(Hp,e)}translateOnAxis(e,t){return kp.copy(e).applyQuaternion(this.quaternion),this.position.add(kp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bp,e)}translateY(e){return this.translateOnAxis(zp,e)}translateZ(e){return this.translateOnAxis(Hp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(dr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?uc.copy(e):uc.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?dr.lookAt(ra,uc,this.up):dr.lookAt(uc,ra,this.up),this.quaternion.setFromRotationMatrix(dr),r&&(dr.extractRotation(r.matrixWorld),Qs.setFromRotationMatrix(dr),this.quaternion.premultiply(Qs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vp),eo.child=e,this.dispatchEvent(eo),eo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Vx),hh.child=e,this.dispatchEvent(hh),hh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),dr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),dr.multiply(e.parent.matrixWorld)),e.applyMatrix4(dr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vp),eo.child=e,this.dispatchEvent(eo),eo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,e,zx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,Hx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};mn.DEFAULT_UP=new K(0,1,0);mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ki=new K,pr=new K,uh=new K,mr=new K,to=new K,no=new K,Gp=new K,fh=new K,dh=new K,ph=new K,mh=new Zt,gh=new Zt,xh=new Zt,Xr=class n{constructor(e=new K,t=new K,i=new K){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Ki.subVectors(e,t),r.cross(Ki);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Ki.subVectors(r,t),pr.subVectors(i,t),uh.subVectors(e,t);let o=Ki.dot(Ki),a=Ki.dot(pr),c=Ki.dot(uh),l=pr.dot(pr),h=pr.dot(uh),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,m=(o*h-a*c)*f;return s.set(1-d-m,m,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,mr)===null?!1:mr.x>=0&&mr.y>=0&&mr.x+mr.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,mr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,mr.x),c.addScaledVector(o,mr.y),c.addScaledVector(a,mr.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return mh.setScalar(0),gh.setScalar(0),xh.setScalar(0),mh.fromBufferAttribute(e,t),gh.fromBufferAttribute(e,i),xh.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(mh,s.x),o.addScaledVector(gh,s.y),o.addScaledVector(xh,s.z),o}static isFrontFacing(e,t,i,r){return Ki.subVectors(i,t),pr.subVectors(e,t),Ki.cross(pr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ki.subVectors(this.c,this.b),pr.subVectors(this.a,this.b),Ki.cross(pr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;to.subVectors(r,i),no.subVectors(s,i),fh.subVectors(e,i);let c=to.dot(fh),l=no.dot(fh);if(c<=0&&l<=0)return t.copy(i);dh.subVectors(e,r);let h=to.dot(dh),u=no.dot(dh);if(h>=0&&u<=h)return t.copy(r);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(i).addScaledVector(to,o);ph.subVectors(e,s);let d=to.dot(ph),m=no.dot(ph);if(m>=0&&d<=m)return t.copy(s);let x=d*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(i).addScaledVector(no,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return Gp.subVectors(s,r),a=(u-h)/(u-h+(d-m)),t.copy(r).addScaledVector(Gp,a);let p=1/(g+x+f);return o=x*p,a=f*p,t.copy(i).addScaledVector(to,o).addScaledVector(no,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},n0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vr={h:0,s:0,l:0},fc={h:0,s:0,l:0};function vh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var gt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ot.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=Ot.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ot.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=Ot.workingColorSpace){if(e=nf(e,1),t=ti(t,0,1),i=ti(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=vh(o,s,e+1/3),this.g=vh(o,s,e),this.b=vh(o,s,e-1/3)}return Ot.toWorkingColorSpace(this,r),this}setStyle(e,t=xn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xn){let i=n0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mr(e.r),this.g=Mr(e.g),this.b=Mr(e.b),this}copyLinearToSRGB(e){return this.r=xo(e.r),this.g=xo(e.g),this.b=xo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xn){return Ot.fromWorkingColorSpace(ei.copy(this),e),Math.round(ti(ei.r*255,0,255))*65536+Math.round(ti(ei.g*255,0,255))*256+Math.round(ti(ei.b*255,0,255))}getHexString(e=xn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ot.workingColorSpace){Ot.fromWorkingColorSpace(ei.copy(this),t);let i=ei.r,r=ei.g,s=ei.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-i)/u+2;break;case s:c=(i-r)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Ot.workingColorSpace){return Ot.fromWorkingColorSpace(ei.copy(this),t),e.r=ei.r,e.g=ei.g,e.b=ei.b,e}getStyle(e=xn){Ot.fromWorkingColorSpace(ei.copy(this),e);let t=ei.r,i=ei.g,r=ei.b;return e!==xn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Vr),this.setHSL(Vr.h+e,Vr.s+t,Vr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Vr),e.getHSL(fc);let i=xa(Vr.h,fc.h,t),r=xa(Vr.s,fc.s,t),s=xa(Vr.l,fc.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ei=new gt;gt.NAMES=n0;var Gx=0,fi=class extends Kr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gx++}),this.uuid=Ji(),this.name="",this.blending=mo,this.side=nr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uh,this.blendDst=Nh,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gt(0,0,0),this.blendAlpha=0,this.depthFunc=_o,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ap,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$s,this.stencilZFail=$s,this.stencilZPass=$s,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==mo&&(i.blending=this.blending),this.side!==nr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Uh&&(i.blendSrc=this.blendSrc),this.blendDst!==Nh&&(i.blendDst=this.blendDst),this.blendEquation!==Es&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==_o&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ap&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$s&&(i.stencilFail=this.stencilFail),this.stencilZFail!==$s&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==$s&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ui=class extends fi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=zm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Cn=new K,dc=new xt,Jt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=xu,this.updateRanges=[],this.gpuType=ji,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)dc.fromBufferAttribute(this,t),dc.applyMatrix3(e),this.setXY(t,dc.x,dc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Cn.fromBufferAttribute(this,t),Cn.applyMatrix3(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Cn.fromBufferAttribute(this,t),Cn.applyMatrix4(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Cn.fromBufferAttribute(this,t),Cn.applyNormalMatrix(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Cn.fromBufferAttribute(this,t),Cn.transformDirection(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Zi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=en(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Zi(t,this.array)),t}setX(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Zi(t,this.array)),t}setY(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Zi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Zi(t,this.array)),t}setW(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=en(t,this.array),i=en(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=en(t,this.array),i=en(i,this.array),r=en(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=en(t,this.array),i=en(i,this.array),r=en(r,this.array),s=en(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==xu&&(e.usage=this.usage),e}};var Wc=class extends Jt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Xc=class extends Jt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Sn=class extends Jt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Wx=0,Ci=new yt,_h=new mn,io=new K,vi=new Li,sa=new Li,qn=new K,wn=class n extends Kr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wx++}),this.uuid=Ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(t0(e)?Xc:Wc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new At().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ci.makeRotationFromQuaternion(e),this.applyMatrix4(Ci),this}rotateX(e){return Ci.makeRotationX(e),this.applyMatrix4(Ci),this}rotateY(e){return Ci.makeRotationY(e),this.applyMatrix4(Ci),this}rotateZ(e){return Ci.makeRotationZ(e),this.applyMatrix4(Ci),this}translate(e,t,i){return Ci.makeTranslation(e,t,i),this.applyMatrix4(Ci),this}scale(e,t,i){return Ci.makeScale(e,t,i),this.applyMatrix4(Ci),this}lookAt(e){return _h.lookAt(e),_h.updateMatrix(),this.applyMatrix4(_h.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(io).negate(),this.translate(io.x,io.y,io.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Sn(i,3))}else{for(let i=0,r=t.count;i<r;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];vi.setFromBufferAttribute(s),this.morphTargetsRelative?(qn.addVectors(this.boundingBox.min,vi.min),this.boundingBox.expandByPoint(qn),qn.addVectors(this.boundingBox.max,vi.max),this.boundingBox.expandByPoint(qn)):(this.boundingBox.expandByPoint(vi.min),this.boundingBox.expandByPoint(vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(e){let i=this.boundingSphere.center;if(vi.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];sa.setFromBufferAttribute(a),this.morphTargetsRelative?(qn.addVectors(vi.min,sa.min),vi.expandByPoint(qn),qn.addVectors(vi.max,sa.max),vi.expandByPoint(qn)):(vi.expandByPoint(sa.min),vi.expandByPoint(sa.max))}vi.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)qn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(qn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)qn.fromBufferAttribute(a,l),c&&(io.fromBufferAttribute(e,l),qn.add(io)),r=Math.max(r,i.distanceToSquared(qn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Jt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let U=0;U<i.count;U++)a[U]=new K,c[U]=new K;let l=new K,h=new K,u=new K,f=new xt,d=new xt,m=new xt,x=new K,g=new K;function p(U,S,M){l.fromBufferAttribute(i,U),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,M),f.fromBufferAttribute(s,U),d.fromBufferAttribute(s,S),m.fromBufferAttribute(s,M),h.sub(l),u.sub(l),d.sub(f),m.sub(f);let O=1/(d.x*m.y-m.x*d.y);isFinite(O)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(O),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(O),a[U].add(x),a[S].add(x),a[M].add(x),c[U].add(g),c[S].add(g),c[M].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let U=0,S=y.length;U<S;++U){let M=y[U],O=M.start,L=M.count;for(let P=O,k=O+L;P<k;P+=3)p(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let w=new K,_=new K,R=new K,A=new K;function E(U){R.fromBufferAttribute(r,U),A.copy(R);let S=a[U];w.copy(S),w.sub(R.multiplyScalar(R.dot(S))).normalize(),_.crossVectors(A,S);let O=_.dot(c[U])<0?-1:1;o.setXYZW(U,w.x,w.y,w.z,O)}for(let U=0,S=y.length;U<S;++U){let M=y[U],O=M.start,L=M.count;for(let P=O,k=O+L;P<k;P+=3)E(e.getX(P+0)),E(e.getX(P+1)),E(e.getX(P+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Jt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let r=new K,s=new K,o=new K,a=new K,c=new K,l=new K,h=new K,u=new K;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),a.add(h),c.add(h),l.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)qn.fromBufferAttribute(e,t),qn.normalize(),e.setXYZ(t,qn.x,qn.y,qn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[m++]=l[d++]}return new Jt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,i);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,i);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],u=s[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wp=new yt,bs=new Eo,pc=new _i,Xp=new K,mc=new K,gc=new K,xc=new K,yh=new K,vc=new K,qp=new K,_c=new K,Ft=class extends mn{constructor(e=new wn,t=new Ui){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){vc.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],u=s[c];h!==0&&(yh.fromBufferAttribute(u,e),o?vc.addScaledVector(yh,h):vc.addScaledVector(yh.sub(t),h))}t.add(vc)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),pc.copy(i.boundingSphere),pc.applyMatrix4(s),bs.copy(e.ray).recast(e.near),!(pc.containsPoint(bs.origin)===!1&&(bs.intersectSphere(pc,Xp)===null||bs.origin.distanceToSquared(Xp)>(e.far-e.near)**2))&&(Wp.copy(s).invert(),bs.copy(e.ray).applyMatrix4(Wp),!(i.boundingBox!==null&&bs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,bs)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),w=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let _=y,R=w;_<R;_+=3){let A=a.getX(_),E=a.getX(_+1),U=a.getX(_+2);r=yc(this,p,e,i,l,h,u,A,E,U),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let y=a.getX(g),w=a.getX(g+1),_=a.getX(g+2);r=yc(this,o,e,i,l,h,u,y,w,_),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),w=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let _=y,R=w;_<R;_+=3){let A=_,E=_+1,U=_+2;r=yc(this,p,e,i,l,h,u,A,E,U),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let y=g,w=g+1,_=g+2;r=yc(this,o,e,i,l,h,u,y,w,_),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function Xx(n,e,t,i,r,s,o,a){let c;if(e.side===$n?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===nr,a),c===null)return null;_c.copy(a),_c.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(_c);return l<t.near||l>t.far?null:{distance:l,point:_c.clone(),object:n}}function yc(n,e,t,i,r,s,o,a,c,l){n.getVertexPosition(a,mc),n.getVertexPosition(c,gc),n.getVertexPosition(l,xc);let h=Xx(n,e,t,i,mc,gc,xc,qp);if(h){let u=new K;Xr.getBarycoord(qp,mc,gc,xc,u),r&&(h.uv=Xr.getInterpolatedAttribute(r,a,c,l,u,new xt)),s&&(h.uv1=Xr.getInterpolatedAttribute(s,a,c,l,u,new xt)),o&&(h.normal=Xr.getInterpolatedAttribute(o,a,c,l,u,new K),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new K,materialIndex:0};Xr.getNormal(mc,gc,xc,f.normal),h.face=f,h.barycoord=u}return h}var Ps=class n extends wn{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,i,t,e,o,s,0),m("z","y","x",1,-1,i,t,-e,o,s,1),m("x","z","y",1,1,e,i,t,r,o,2),m("x","z","y",1,-1,e,i,-t,r,o,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Sn(l,3)),this.setAttribute("normal",new Sn(h,3)),this.setAttribute("uv",new Sn(u,2));function m(x,g,p,y,w,_,R,A,E,U,S){let M=_/E,O=R/U,L=_/2,P=R/2,k=A/2,B=E+1,V=U+1,ee=0,W=0,oe=new K;for(let N=0;N<V;N++){let z=N*O-P;for(let ie=0;ie<B;ie++){let Me=ie*M-L;oe[x]=Me*y,oe[g]=z*w,oe[p]=k,l.push(oe.x,oe.y,oe.z),oe[x]=0,oe[g]=0,oe[p]=A>0?1:-1,h.push(oe.x,oe.y,oe.z),u.push(ie/E),u.push(1-N/U),ee+=1}}for(let N=0;N<U;N++)for(let z=0;z<E;z++){let ie=f+z+B*N,Me=f+z+B*(N+1),G=f+(z+1)+B*(N+1),ae=f+(z+1)+B*N;c.push(ie,Me,ae),c.push(Me,G,ae),W+=6}a.addGroup(d,W,S),d+=W,f+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ro(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function ai(n){let e={};for(let t=0;t<n.length;t++){let i=Ro(n[t]);for(let r in i)e[r]=i[r]}return e}function qx(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function i0(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ot.workingColorSpace}var $x={clone:Ro,merge:ai},Yx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fn=class extends fi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yx,this.fragmentShader=Kx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ro(e.uniforms),this.uniformsGroups=qx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},qc=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=yr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Gr=new K,$p=new xt,Yp=new xt,In=class extends qc{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ao*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ga*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ao*2*Math.atan(Math.tan(ga*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Gr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gr.x,Gr.y).multiplyScalar(-e/Gr.z),Gr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Gr.x,Gr.y).multiplyScalar(-e/Gr.z)}getViewSize(e,t){return this.getViewBounds(e,$p,Yp),t.subVectors(Yp,$p)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ga*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ro=-90,so=1,Mu=class extends mn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new In(ro,so,e,t);r.layers=this.layers,this.add(r);let s=new In(ro,so,e,t);s.layers=this.layers,this.add(s);let o=new In(ro,so,e,t);o.layers=this.layers,this.add(o);let a=new In(ro,so,e,t);a.layers=this.layers,this.add(a);let c=new In(ro,so,e,t);c.layers=this.layers,this.add(c);let l=new In(ro,so,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===yr)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===zc)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},$c=class extends Yn{constructor(e,t,i,r,s,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:yo,super(e,t,i,r,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},bu=class extends Qi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new $c(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ui}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Ps(5,5,5),s=new Fn({name:"CubemapFromEquirect",uniforms:Ro(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:$n,blending:$r});s.uniforms.tEquirect.value=t;let o=new Ft(r,s),a=t.minFilter;return t.minFilter===tr&&(t.minFilter=ui),new Mu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,r){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},Mh=new K,Zx=new K,jx=new At,vr=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Mh.subVectors(i,t).cross(Zx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Mh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||jx.getNormalMatrix(e),r=this.coplanarPoint(Mh).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ss=new _i,Mc=new K,ba=class{constructor(e=new vr,t=new vr,i=new vr,r=new vr,s=new vr,o=new vr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=yr){let i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],c=r[3],l=r[4],h=r[5],u=r[6],f=r[7],d=r[8],m=r[9],x=r[10],g=r[11],p=r[12],y=r[13],w=r[14],_=r[15];if(i[0].setComponents(c-s,f-l,g-d,_-p).normalize(),i[1].setComponents(c+s,f+l,g+d,_+p).normalize(),i[2].setComponents(c+o,f+h,g+m,_+y).normalize(),i[3].setComponents(c-o,f-h,g-m,_-y).normalize(),i[4].setComponents(c-a,f-u,g-x,_-w).normalize(),t===yr)i[5].setComponents(c+a,f+u,g+x,_+w).normalize();else if(t===zc)i[5].setComponents(a,u,x,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ss.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ss.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(e){return Ss.center.set(0,0,0),Ss.radius=.7071067811865476,Ss.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Mc.x=r.normal.x>0?e.max.x:e.min.x,Mc.y=r.normal.y>0?e.max.y:e.min.y,Mc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Mc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function r0(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Jx(n){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var Co=class n extends wn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,h=c+1,u=e/a,f=t/c,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let y=p*f-o;for(let w=0;w<l;w++){let _=w*u-s;m.push(_,-y,0),x.push(0,0,1),g.push(w/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){let w=y+l*p,_=y+l*(p+1),R=y+1+l*(p+1),A=y+1+l*p;d.push(w,_,A),d.push(_,R,A)}this.setIndex(d),this.setAttribute("position",new Sn(m,3)),this.setAttribute("normal",new Sn(x,3)),this.setAttribute("uv",new Sn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Qx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ev=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,tv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,iv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sv=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,ov=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,av=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,cv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,uv=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,fv=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,dv=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,pv=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,mv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_v=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,yv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Mv=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,bv=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Sv=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,wv=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Tv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Av=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ev=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Iv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Lv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Dv=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Uv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ov=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zv=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Hv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gv=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Xv=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,qv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$v=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kv=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,jv=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Jv=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Qv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,e_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,t_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,n_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,s_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,o_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,a_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,c_=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,l_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,h_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,u_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,f_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,d_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p_=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,m_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,x_=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,v_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,__=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,M_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,b_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,S_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,w_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,T_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,A_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,E_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,R_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,C_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,I_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,P_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,L_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,D_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,U_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,N_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,O_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,F_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,k_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,B_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,z_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,H_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,V_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,G_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,W_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,X_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,q_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,$_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Y_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,K_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Z_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,j_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,J_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Q_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ey=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ty=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ny=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ry=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,sy=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,oy=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,ay=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,cy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ly=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hy=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,uy=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,fy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,dy=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,py=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,my=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gy=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,xy=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vy=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,_y=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,yy=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,My=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,by=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Sy=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wy=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ty=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ay=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Ey=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ry=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Cy=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Iy=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Py=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ct={alphahash_fragment:Qx,alphahash_pars_fragment:ev,alphamap_fragment:tv,alphamap_pars_fragment:nv,alphatest_fragment:iv,alphatest_pars_fragment:rv,aomap_fragment:sv,aomap_pars_fragment:ov,batching_pars_vertex:av,batching_vertex:cv,begin_vertex:lv,beginnormal_vertex:hv,bsdfs:uv,iridescence_fragment:fv,bumpmap_pars_fragment:dv,clipping_planes_fragment:pv,clipping_planes_pars_fragment:mv,clipping_planes_pars_vertex:gv,clipping_planes_vertex:xv,color_fragment:vv,color_pars_fragment:_v,color_pars_vertex:yv,color_vertex:Mv,common:bv,cube_uv_reflection_fragment:Sv,defaultnormal_vertex:wv,displacementmap_pars_vertex:Tv,displacementmap_vertex:Av,emissivemap_fragment:Ev,emissivemap_pars_fragment:Rv,colorspace_fragment:Cv,colorspace_pars_fragment:Iv,envmap_fragment:Pv,envmap_common_pars_fragment:Lv,envmap_pars_fragment:Dv,envmap_pars_vertex:Uv,envmap_physical_pars_fragment:Xv,envmap_vertex:Nv,fog_vertex:Ov,fog_pars_vertex:Fv,fog_fragment:kv,fog_pars_fragment:Bv,gradientmap_pars_fragment:zv,lightmap_pars_fragment:Hv,lights_lambert_fragment:Vv,lights_lambert_pars_fragment:Gv,lights_pars_begin:Wv,lights_toon_fragment:qv,lights_toon_pars_fragment:$v,lights_phong_fragment:Yv,lights_phong_pars_fragment:Kv,lights_physical_fragment:Zv,lights_physical_pars_fragment:jv,lights_fragment_begin:Jv,lights_fragment_maps:Qv,lights_fragment_end:e_,logdepthbuf_fragment:t_,logdepthbuf_pars_fragment:n_,logdepthbuf_pars_vertex:i_,logdepthbuf_vertex:r_,map_fragment:s_,map_pars_fragment:o_,map_particle_fragment:a_,map_particle_pars_fragment:c_,metalnessmap_fragment:l_,metalnessmap_pars_fragment:h_,morphinstance_vertex:u_,morphcolor_vertex:f_,morphnormal_vertex:d_,morphtarget_pars_vertex:p_,morphtarget_vertex:m_,normal_fragment_begin:g_,normal_fragment_maps:x_,normal_pars_fragment:v_,normal_pars_vertex:__,normal_vertex:y_,normalmap_pars_fragment:M_,clearcoat_normal_fragment_begin:b_,clearcoat_normal_fragment_maps:S_,clearcoat_pars_fragment:w_,iridescence_pars_fragment:T_,opaque_fragment:A_,packing:E_,premultiplied_alpha_fragment:R_,project_vertex:C_,dithering_fragment:I_,dithering_pars_fragment:P_,roughnessmap_fragment:L_,roughnessmap_pars_fragment:D_,shadowmap_pars_fragment:U_,shadowmap_pars_vertex:N_,shadowmap_vertex:O_,shadowmask_pars_fragment:F_,skinbase_vertex:k_,skinning_pars_vertex:B_,skinning_vertex:z_,skinnormal_vertex:H_,specularmap_fragment:V_,specularmap_pars_fragment:G_,tonemapping_fragment:W_,tonemapping_pars_fragment:X_,transmission_fragment:q_,transmission_pars_fragment:$_,uv_pars_fragment:Y_,uv_pars_vertex:K_,uv_vertex:Z_,worldpos_vertex:j_,background_vert:J_,background_frag:Q_,backgroundCube_vert:ey,backgroundCube_frag:ty,cube_vert:ny,cube_frag:iy,depth_vert:ry,depth_frag:sy,distanceRGBA_vert:oy,distanceRGBA_frag:ay,equirect_vert:cy,equirect_frag:ly,linedashed_vert:hy,linedashed_frag:uy,meshbasic_vert:fy,meshbasic_frag:dy,meshlambert_vert:py,meshlambert_frag:my,meshmatcap_vert:gy,meshmatcap_frag:xy,meshnormal_vert:vy,meshnormal_frag:_y,meshphong_vert:yy,meshphong_frag:My,meshphysical_vert:by,meshphysical_frag:Sy,meshtoon_vert:wy,meshtoon_frag:Ty,points_vert:Ay,points_frag:Ey,shadow_vert:Ry,shadow_frag:Cy,sprite_vert:Iy,sprite_frag:Py},$e={common:{diffuse:{value:new gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new At}},envmap:{envMap:{value:null},envMapRotation:{value:new At},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new At}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new At}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new At},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new At},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new At},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new At}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new At}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new At}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0},uvTransform:{value:new At}},sprite:{diffuse:{value:new gt(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}}},er={basic:{uniforms:ai([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.fog]),vertexShader:Ct.meshbasic_vert,fragmentShader:Ct.meshbasic_frag},lambert:{uniforms:ai([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new gt(0)}}]),vertexShader:Ct.meshlambert_vert,fragmentShader:Ct.meshlambert_frag},phong:{uniforms:ai([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new gt(0)},specular:{value:new gt(1118481)},shininess:{value:30}}]),vertexShader:Ct.meshphong_vert,fragmentShader:Ct.meshphong_frag},standard:{uniforms:ai([$e.common,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.roughnessmap,$e.metalnessmap,$e.fog,$e.lights,{emissive:{value:new gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag},toon:{uniforms:ai([$e.common,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.gradientmap,$e.fog,$e.lights,{emissive:{value:new gt(0)}}]),vertexShader:Ct.meshtoon_vert,fragmentShader:Ct.meshtoon_frag},matcap:{uniforms:ai([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,{matcap:{value:null}}]),vertexShader:Ct.meshmatcap_vert,fragmentShader:Ct.meshmatcap_frag},points:{uniforms:ai([$e.points,$e.fog]),vertexShader:Ct.points_vert,fragmentShader:Ct.points_frag},dashed:{uniforms:ai([$e.common,$e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ct.linedashed_vert,fragmentShader:Ct.linedashed_frag},depth:{uniforms:ai([$e.common,$e.displacementmap]),vertexShader:Ct.depth_vert,fragmentShader:Ct.depth_frag},normal:{uniforms:ai([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,{opacity:{value:1}}]),vertexShader:Ct.meshnormal_vert,fragmentShader:Ct.meshnormal_frag},sprite:{uniforms:ai([$e.sprite,$e.fog]),vertexShader:Ct.sprite_vert,fragmentShader:Ct.sprite_frag},background:{uniforms:{uvTransform:{value:new At},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ct.background_vert,fragmentShader:Ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new At}},vertexShader:Ct.backgroundCube_vert,fragmentShader:Ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ct.cube_vert,fragmentShader:Ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ct.equirect_vert,fragmentShader:Ct.equirect_frag},distanceRGBA:{uniforms:ai([$e.common,$e.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ct.distanceRGBA_vert,fragmentShader:Ct.distanceRGBA_frag},shadow:{uniforms:ai([$e.lights,$e.fog,{color:{value:new gt(0)},opacity:{value:1}}]),vertexShader:Ct.shadow_vert,fragmentShader:Ct.shadow_frag}};er.physical={uniforms:ai([er.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new At},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new At},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new At},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new At},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new At},sheen:{value:0},sheenColor:{value:new gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new At},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new At},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new At},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new At},attenuationDistance:{value:0},attenuationColor:{value:new gt(0)},specularColor:{value:new gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new At},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new At},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new At}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag};var bc={r:0,b:0,g:0},ws=new Di,Ly=new yt;function Dy(n,e,t,i,r,s,o){let a=new gt(0),c=s===!0?0:1,l,h,u=null,f=0,d=null;function m(y){let w=y.isScene===!0?y.background:null;return w&&w.isTexture&&(w=(y.backgroundBlurriness>0?t:e).get(w)),w}function x(y){let w=!1,_=m(y);_===null?p(a,c):_&&_.isColor&&(p(_,1),w=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||w)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(y,w){let _=m(w);_&&(_.isCubeTexture||_.mapping===ul)?(h===void 0&&(h=new Ft(new Ps(1,1,1),new Fn({name:"BackgroundCubeMaterial",uniforms:Ro(er.backgroundCube.uniforms),vertexShader:er.backgroundCube.vertexShader,fragmentShader:er.backgroundCube.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,A,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),ws.copy(w.backgroundRotation),ws.x*=-1,ws.y*=-1,ws.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ws.y*=-1,ws.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ly.makeRotationFromEuler(ws)),h.material.toneMapped=Ot.getTransfer(_.colorSpace)!==rn,(u!==_||f!==_.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Ft(new Co(2,2),new Fn({name:"BackgroundMaterial",uniforms:Ro(er.background.uniforms),vertexShader:er.background.vertexShader,fragmentShader:er.background.fragmentShader,side:nr,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Ot.getTransfer(_.colorSpace)!==rn,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=_,f=_.version,d=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,w){y.getRGB(bc,i0(n)),i.buffers.color.setClear(bc.r,bc.g,bc.b,w,o)}return{getClearColor:function(){return a},setClearColor:function(y,w=1){a.set(y),c=w,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:x,addToRenderList:g}}function Uy(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,o=!1;function a(M,O,L,P,k){let B=!1,V=u(P,L,O);s!==V&&(s=V,l(s.object)),B=d(M,P,L,k),B&&m(M,P,L,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,_(M,O,L,P),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return n.createVertexArray()}function l(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function u(M,O,L){let P=L.wireframe===!0,k=i[M.id];k===void 0&&(k={},i[M.id]=k);let B=k[O.id];B===void 0&&(B={},k[O.id]=B);let V=B[P];return V===void 0&&(V=f(c()),B[P]=V),V}function f(M){let O=[],L=[],P=[];for(let k=0;k<t;k++)O[k]=0,L[k]=0,P[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:L,attributeDivisors:P,object:M,attributes:{},index:null}}function d(M,O,L,P){let k=s.attributes,B=O.attributes,V=0,ee=L.getAttributes();for(let W in ee)if(ee[W].location>=0){let N=k[W],z=B[W];if(z===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(z=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(z=M.instanceColor)),N===void 0||N.attribute!==z||z&&N.data!==z.data)return!0;V++}return s.attributesNum!==V||s.index!==P}function m(M,O,L,P){let k={},B=O.attributes,V=0,ee=L.getAttributes();for(let W in ee)if(ee[W].location>=0){let N=B[W];N===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(N=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(N=M.instanceColor));let z={};z.attribute=N,N&&N.data&&(z.data=N.data),k[W]=z,V++}s.attributes=k,s.attributesNum=V,s.index=P}function x(){let M=s.newAttributes;for(let O=0,L=M.length;O<L;O++)M[O]=0}function g(M){p(M,0)}function p(M,O){let L=s.newAttributes,P=s.enabledAttributes,k=s.attributeDivisors;L[M]=1,P[M]===0&&(n.enableVertexAttribArray(M),P[M]=1),k[M]!==O&&(n.vertexAttribDivisor(M,O),k[M]=O)}function y(){let M=s.newAttributes,O=s.enabledAttributes;for(let L=0,P=O.length;L<P;L++)O[L]!==M[L]&&(n.disableVertexAttribArray(L),O[L]=0)}function w(M,O,L,P,k,B,V){V===!0?n.vertexAttribIPointer(M,O,L,k,B):n.vertexAttribPointer(M,O,L,P,k,B)}function _(M,O,L,P){x();let k=P.attributes,B=L.getAttributes(),V=O.defaultAttributeValues;for(let ee in B){let W=B[ee];if(W.location>=0){let oe=k[ee];if(oe===void 0&&(ee==="instanceMatrix"&&M.instanceMatrix&&(oe=M.instanceMatrix),ee==="instanceColor"&&M.instanceColor&&(oe=M.instanceColor)),oe!==void 0){let N=oe.normalized,z=oe.itemSize,ie=e.get(oe);if(ie===void 0)continue;let Me=ie.buffer,G=ie.type,ae=ie.bytesPerElement,ue=G===n.INT||G===n.UNSIGNED_INT||oe.gpuType===Ku;if(oe.isInterleavedBufferAttribute){let ve=oe.data,Z=ve.stride,le=oe.offset;if(ve.isInstancedInterleavedBuffer){for(let pe=0;pe<W.locationSize;pe++)p(W.location+pe,ve.meshPerAttribute);M.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let pe=0;pe<W.locationSize;pe++)g(W.location+pe);n.bindBuffer(n.ARRAY_BUFFER,Me);for(let pe=0;pe<W.locationSize;pe++)w(W.location+pe,z/W.locationSize,G,N,Z*ae,(le+z/W.locationSize*pe)*ae,ue)}else{if(oe.isInstancedBufferAttribute){for(let ve=0;ve<W.locationSize;ve++)p(W.location+ve,oe.meshPerAttribute);M.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let ve=0;ve<W.locationSize;ve++)g(W.location+ve);n.bindBuffer(n.ARRAY_BUFFER,Me);for(let ve=0;ve<W.locationSize;ve++)w(W.location+ve,z/W.locationSize,G,N,z*ae,z/W.locationSize*ve*ae,ue)}}else if(V!==void 0){let N=V[ee];if(N!==void 0)switch(N.length){case 2:n.vertexAttrib2fv(W.location,N);break;case 3:n.vertexAttrib3fv(W.location,N);break;case 4:n.vertexAttrib4fv(W.location,N);break;default:n.vertexAttrib1fv(W.location,N)}}}}y()}function R(){U();for(let M in i){let O=i[M];for(let L in O){let P=O[L];for(let k in P)h(P[k].object),delete P[k];delete O[L]}delete i[M]}}function A(M){if(i[M.id]===void 0)return;let O=i[M.id];for(let L in O){let P=O[L];for(let k in P)h(P[k].object),delete P[k];delete O[L]}delete i[M.id]}function E(M){for(let O in i){let L=i[O];if(L[M.id]===void 0)continue;let P=L[M.id];for(let k in P)h(P[k].object),delete P[k];delete L[M.id]}}function U(){S(),o=!0,s!==r&&(s=r,l(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:U,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function Ny(n,e,t){let i;function r(l){i=l}function s(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];t.update(d,i,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*f[x];t.update(m,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Oy(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(E){return!(E!==Ii&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let U=E===ks&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==br&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==ji&&!U)}function c(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=m>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:_,vertexTextures:R,maxSamples:A}}function Fy(n){let e=this,t=null,i=0,r=!1,s=!1,o=new vr,a=new At,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||r;return r=f,i=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=n.get(u);if(!r||m===null||m.length===0||s&&!g)s?h(null):l();else{let y=s?0:i,w=y*4,_=p.clippingState||null;c.value=_,_=h(m,f,w,d);for(let R=0;R!==w;++R)_[R]=t[R];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let w=0,_=d;w!==x;++w,_+=4)o.copy(u[w]).applyMatrix4(y,a),o.normal.toArray(g,_),g[_+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function ky(n){let e=new WeakMap;function t(o,a){return a===Gh?o.mapping=yo:a===Wh&&(o.mapping=Mo),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Gh||a===Wh)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new bu(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var Zr=class extends qc{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},po=4,Kp=[.125,.215,.35,.446,.526,.582],Rs=20,bh=new Zr,Zp=new gt,Sh=null,wh=0,Th=0,Ah=!1,As=(1+Math.sqrt(5))/2,oo=1/As,jp=[new K(-As,oo,0),new K(As,oo,0),new K(-oo,0,As),new K(oo,0,As),new K(0,As,-oo),new K(0,As,oo),new K(-1,1,-1),new K(1,1,-1),new K(-1,1,1),new K(1,1,1)],Io=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Sh=this._renderer.getRenderTarget(),wh=this._renderer.getActiveCubeFace(),Th=this._renderer.getActiveMipmapLevel(),Ah=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=em(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Sh,wh,Th),this._renderer.xr.enabled=Ah,e.scissorTest=!1,Sc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===yo||e.mapping===Mo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Sh=this._renderer.getRenderTarget(),wh=this._renderer.getActiveCubeFace(),Th=this._renderer.getActiveMipmapLevel(),Ah=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:ui,minFilter:ui,generateMipmaps:!1,type:ks,format:Ii,colorSpace:ii,depthBuffer:!1},r=Jp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jp(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=By(s)),this._blurMaterial=zy(s,e,t)}return r}_compileMaterial(e){let t=new Ft(this._lodPlanes[0],e);this._renderer.compile(t,bh)}_sceneToCubeUV(e,t,i,r){let a=new In(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Zp),h.toneMapping=Yr,h.autoClear=!1;let d=new Ui({name:"PMREM.Background",side:$n,depthWrite:!1,depthTest:!1}),m=new Ft(new Ps,d),x=!1,g=e.background;g?g.isColor&&(d.color.copy(g),e.background=null,x=!0):(d.color.copy(Zp),x=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):y===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let w=this._cubeSize;Sc(r,y*w,p>2?w:0,w,w),h.setRenderTarget(r),x&&h.render(m,a),h.render(e,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=g}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===yo||e.mapping===Mo;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=em()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qp());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Ft(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;Sc(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,bh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=jp[(r-s-1)%jp.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ft(this._lodPlanes[r],l),f=l.uniforms,d=this._sizeLods[i]-1,m=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Rs-1),x=s/m,g=isFinite(s)?1+Math.floor(h*x):Rs;g>Rs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Rs}`);let p=[],y=0;for(let E=0;E<Rs;++E){let U=E/x,S=Math.exp(-U*U/2);p.push(S),E===0?y+=S:E<g&&(y+=2*S)}for(let E=0;E<p.length;E++)p[E]=p[E]/y;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:w}=this;f.dTheta.value=m,f.mipInt.value=w-i;let _=this._sizeLods[r],R=3*_*(r>w-po?r-w+po:0),A=4*(this._cubeSize-_);Sc(t,R,A,3*_,2*_),c.setRenderTarget(t),c.render(u,bh)}};function By(n){let e=[],t=[],i=[],r=n,s=n-po+1+Kp.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>n-po?c=Kp[o-n+po-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,g=2,p=1,y=new Float32Array(x*m*d),w=new Float32Array(g*m*d),_=new Float32Array(p*m*d);for(let A=0;A<d;A++){let E=A%3*2/3-1,U=A>2?0:-1,S=[E,U,0,E+2/3,U,0,E+2/3,U+1,0,E,U,0,E+2/3,U+1,0,E,U+1,0];y.set(S,x*m*A),w.set(f,g*m*A);let M=[A,A,A,A,A,A];_.set(M,p*m*A)}let R=new wn;R.setAttribute("position",new Jt(y,x)),R.setAttribute("uv",new Jt(w,g)),R.setAttribute("faceIndex",new Jt(_,p)),e.push(R),r>po&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Jp(n,e,t){let i=new Qi(n,e,t);return i.texture.mapping=ul,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Sc(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function zy(n,e,t){let i=new Float32Array(Rs),r=new K(0,1,0);return new Fn({name:"SphericalGaussianBlur",defines:{n:Rs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:rf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:$r,depthTest:!1,depthWrite:!1})}function Qp(){return new Fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:$r,depthTest:!1,depthWrite:!1})}function em(){return new Fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$r,depthTest:!1,depthWrite:!1})}function rf(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Hy(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Gh||c===Wh,h=c===yo||c===Mo;if(l||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Io(n)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&r(d)?(t===null&&(t=new Io(n)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Vy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&da("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Gy(n,e,t,i){let r={},s=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);for(let m in f.morphAttributes){let x=f.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)e.remove(x[g])}f.removeEventListener("dispose",o),delete r[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let m in f)e.update(f[m],n.ARRAY_BUFFER);let d=u.morphAttributes;for(let m in d){let x=d[m];for(let g=0,p=x.length;g<p;g++)e.update(x[g],n.ARRAY_BUFFER)}}function l(u){let f=[],d=u.index,m=u.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let w=0,_=y.length;w<_;w+=3){let R=y[w+0],A=y[w+1],E=y[w+2];f.push(R,A,A,E,E,R)}}else if(m!==void 0){let y=m.array;x=m.version;for(let w=0,_=y.length/3-1;w<_;w+=3){let R=w+0,A=w+1,E=w+2;f.push(R,A,A,E,E,R)}}else return;let g=new(t0(f)?Xc:Wc)(f,1);g.version=x;let p=s.get(u);p&&e.remove(p),s.set(u,g)}function h(u){let f=s.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Wy(n,e,t){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,d){n.drawElements(i,d,s,f*o),t.update(d,i,1)}function l(f,d,m){m!==0&&(n.drawElementsInstanced(i,d,s,f*o,m),t.update(d,i,m))}function h(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,i,1)}function u(f,d,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,s,f,0,x,0,m);let p=0;for(let y=0;y<m;y++)p+=d[y]*x[y];t.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Xy(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function qy(n,e,t){let i=new WeakMap,r=new Zt;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let S=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],w=0;d===!0&&(w=1),m===!0&&(w=2),x===!0&&(w=3);let _=a.attributes.position.count*w,R=1;_>e.maxTextureSize&&(R=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let A=new Float32Array(_*R*4*u),E=new Vc(A,_,R,u);E.type=ji,E.needsUpdate=!0;let U=w*4;for(let M=0;M<u;M++){let O=g[M],L=p[M],P=y[M],k=_*R*4*M;for(let B=0;B<O.count;B++){let V=B*U;d===!0&&(r.fromBufferAttribute(O,B),A[k+V+0]=r.x,A[k+V+1]=r.y,A[k+V+2]=r.z,A[k+V+3]=0),m===!0&&(r.fromBufferAttribute(L,B),A[k+V+4]=r.x,A[k+V+5]=r.y,A[k+V+6]=r.z,A[k+V+7]=0),x===!0&&(r.fromBufferAttribute(P,B),A[k+V+8]=r.x,A[k+V+9]=r.y,A[k+V+10]=r.z,A[k+V+11]=P.itemSize===4?r.w:1)}}f={count:u,texture:E,size:new xt(_,R)},i.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function $y(n,e,t,i){let r=new WeakMap;function s(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return u}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var Yc=class extends Yn{constructor(e,t,i,r,s,o,a,c,l,h=go){if(h!==go&&h!==So)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===go&&(i=Is),i===void 0&&h===So&&(i=bo),super(null,r,s,o,a,c,h,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:ni,this.minFilter=c!==void 0?c:ni,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},s0=new Yn,tm=new Yc(1,1),o0=new Vc,a0=new yu,c0=new $c,nm=[],im=[],rm=new Float32Array(16),sm=new Float32Array(9),om=new Float32Array(4);function ko(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=nm[r];if(s===void 0&&(s=new Float32Array(r),nm[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function kn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Bn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function pl(n,e){let t=im[e];t===void 0&&(t=new Int32Array(e),im[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Yy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Ky(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kn(t,e))return;n.uniform2fv(this.addr,e),Bn(t,e)}}function Zy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kn(t,e))return;n.uniform3fv(this.addr,e),Bn(t,e)}}function jy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kn(t,e))return;n.uniform4fv(this.addr,e),Bn(t,e)}}function Jy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Bn(t,e)}else{if(kn(t,i))return;om.set(i),n.uniformMatrix2fv(this.addr,!1,om),Bn(t,i)}}function Qy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Bn(t,e)}else{if(kn(t,i))return;sm.set(i),n.uniformMatrix3fv(this.addr,!1,sm),Bn(t,i)}}function e1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Bn(t,e)}else{if(kn(t,i))return;rm.set(i),n.uniformMatrix4fv(this.addr,!1,rm),Bn(t,i)}}function t1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function n1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kn(t,e))return;n.uniform2iv(this.addr,e),Bn(t,e)}}function i1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kn(t,e))return;n.uniform3iv(this.addr,e),Bn(t,e)}}function r1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kn(t,e))return;n.uniform4iv(this.addr,e),Bn(t,e)}}function s1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function o1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kn(t,e))return;n.uniform2uiv(this.addr,e),Bn(t,e)}}function a1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kn(t,e))return;n.uniform3uiv(this.addr,e),Bn(t,e)}}function c1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kn(t,e))return;n.uniform4uiv(this.addr,e),Bn(t,e)}}function l1(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(tm.compareFunction=Qm,s=tm):s=s0,t.setTexture2D(e||s,r)}function h1(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||a0,r)}function u1(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||c0,r)}function f1(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||o0,r)}function d1(n){switch(n){case 5126:return Yy;case 35664:return Ky;case 35665:return Zy;case 35666:return jy;case 35674:return Jy;case 35675:return Qy;case 35676:return e1;case 5124:case 35670:return t1;case 35667:case 35671:return n1;case 35668:case 35672:return i1;case 35669:case 35673:return r1;case 5125:return s1;case 36294:return o1;case 36295:return a1;case 36296:return c1;case 35678:case 36198:case 36298:case 36306:case 35682:return l1;case 35679:case 36299:case 36307:return h1;case 35680:case 36300:case 36308:case 36293:return u1;case 36289:case 36303:case 36311:case 36292:return f1}}function p1(n,e){n.uniform1fv(this.addr,e)}function m1(n,e){let t=ko(e,this.size,2);n.uniform2fv(this.addr,t)}function g1(n,e){let t=ko(e,this.size,3);n.uniform3fv(this.addr,t)}function x1(n,e){let t=ko(e,this.size,4);n.uniform4fv(this.addr,t)}function v1(n,e){let t=ko(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function _1(n,e){let t=ko(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function y1(n,e){let t=ko(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function M1(n,e){n.uniform1iv(this.addr,e)}function b1(n,e){n.uniform2iv(this.addr,e)}function S1(n,e){n.uniform3iv(this.addr,e)}function w1(n,e){n.uniform4iv(this.addr,e)}function T1(n,e){n.uniform1uiv(this.addr,e)}function A1(n,e){n.uniform2uiv(this.addr,e)}function E1(n,e){n.uniform3uiv(this.addr,e)}function R1(n,e){n.uniform4uiv(this.addr,e)}function C1(n,e,t){let i=this.cache,r=e.length,s=pl(t,r);kn(i,s)||(n.uniform1iv(this.addr,s),Bn(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||s0,s[o])}function I1(n,e,t){let i=this.cache,r=e.length,s=pl(t,r);kn(i,s)||(n.uniform1iv(this.addr,s),Bn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||a0,s[o])}function P1(n,e,t){let i=this.cache,r=e.length,s=pl(t,r);kn(i,s)||(n.uniform1iv(this.addr,s),Bn(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||c0,s[o])}function L1(n,e,t){let i=this.cache,r=e.length,s=pl(t,r);kn(i,s)||(n.uniform1iv(this.addr,s),Bn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||o0,s[o])}function D1(n){switch(n){case 5126:return p1;case 35664:return m1;case 35665:return g1;case 35666:return x1;case 35674:return v1;case 35675:return _1;case 35676:return y1;case 5124:case 35670:return M1;case 35667:case 35671:return b1;case 35668:case 35672:return S1;case 35669:case 35673:return w1;case 5125:return T1;case 36294:return A1;case 36295:return E1;case 36296:return R1;case 35678:case 36198:case 36298:case 36306:case 35682:return C1;case 35679:case 36299:case 36307:return I1;case 35680:case 36300:case 36308:case 36293:return P1;case 36289:case 36303:case 36311:case 36292:return L1}}var Su=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=d1(t.type)}},wu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=D1(t.type)}},Tu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},Eh=/(\w+)(\])?(\[|\.)?/g;function am(n,e){n.seq.push(e),n.map[e.id]=e}function U1(n,e,t){let i=n.name,r=i.length;for(Eh.lastIndex=0;;){let s=Eh.exec(i),o=Eh.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){am(t,l===void 0?new Su(a,n,e):new wu(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Tu(a),am(t,u)),t=u}}}var vo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);U1(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function cm(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var N1=37297,O1=0;function F1(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var lm=new At;function k1(n){Ot._getMatrix(lm,Ot.workingColorSpace,n);let e=`mat3( ${lm.elements.map(t=>t.toFixed(4))} )`;switch(Ot.getTransfer(n)){case dl:return[e,"LinearTransferOETF"];case rn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function hm(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+F1(n.getShaderSource(e),o)}else return r}function B1(n,e){let t=k1(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function z1(n,e){let t;switch(e){case Zg:t="Linear";break;case jg:t="Reinhard";break;case Jg:t="Cineon";break;case $u:t="ACESFilmic";break;case ex:t="AgX";break;case tx:t="Neutral";break;case Qg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var wc=new K;function H1(){Ot.getLuminanceCoefficients(wc);let n=wc.x.toFixed(4),e=wc.y.toFixed(4),t=wc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function V1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pa).join(`
`)}function G1(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function W1(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function pa(n){return n!==""}function um(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function fm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var X1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Au(n){return n.replace(X1,$1)}var q1=new Map;function $1(n,e){let t=Ct[e];if(t===void 0){let i=q1.get(e);if(i!==void 0)t=Ct[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Au(t)}var Y1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dm(n){return n.replace(Y1,K1)}function K1(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function pm(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Z1(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Bm?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Cg?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===xr&&(e="SHADOWMAP_TYPE_VSM"),e}function j1(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case yo:case Mo:e="ENVMAP_TYPE_CUBE";break;case ul:e="ENVMAP_TYPE_CUBE_UV";break}return e}function J1(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Mo:e="ENVMAP_MODE_REFRACTION";break}return e}function Q1(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case zm:e="ENVMAP_BLENDING_MULTIPLY";break;case Yg:e="ENVMAP_BLENDING_MIX";break;case Kg:e="ENVMAP_BLENDING_ADD";break}return e}function eM(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function tM(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Z1(t),l=j1(t),h=J1(t),u=Q1(t),f=eM(t),d=V1(t),m=G1(s),x=r.createProgram(),g,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(pa).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(pa).join(`
`),p.length>0&&(p+=`
`)):(g=[pm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pa).join(`
`),p=[pm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yr?"#define TONE_MAPPING":"",t.toneMapping!==Yr?Ct.tonemapping_pars_fragment:"",t.toneMapping!==Yr?z1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ct.colorspace_pars_fragment,B1("linearToOutputTexel",t.outputColorSpace),H1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(pa).join(`
`)),o=Au(o),o=um(o,t),o=fm(o,t),a=Au(a),a=um(a,t),a=fm(a,t),o=dm(o),a=dm(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Ep?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ep?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=y+g+o,_=y+p+a,R=cm(r,r.VERTEX_SHADER,w),A=cm(r,r.FRAGMENT_SHADER,_);r.attachShader(x,R),r.attachShader(x,A),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function E(O){if(n.debug.checkShaderErrors){let L=r.getProgramInfoLog(x).trim(),P=r.getShaderInfoLog(R).trim(),k=r.getShaderInfoLog(A).trim(),B=!0,V=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,R,A);else{let ee=hm(r,R,"vertex"),W=hm(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+L+`
`+ee+`
`+W)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(P===""||k==="")&&(V=!1);V&&(O.diagnostics={runnable:B,programLog:L,vertexShader:{log:P,prefix:g},fragmentShader:{log:k,prefix:p}})}r.deleteShader(R),r.deleteShader(A),U=new vo(r,x),S=W1(r,x)}let U;this.getUniforms=function(){return U===void 0&&E(this),U};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(x,N1)),M},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=O1++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=A,this}var nM=0,Eu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Ru(e),t.set(e,i)),i}},Ru=class{constructor(e){this.id=nM++,this.code=e,this.usedTimes=0}};function iM(n,e,t,i,r,s,o){let a=new Gc,c=new Eu,l=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures,d=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function g(S,M,O,L,P){let k=L.fog,B=P.geometry,V=S.isMeshStandardMaterial?L.environment:null,ee=(S.isMeshStandardMaterial?t:e).get(S.envMap||V),W=ee&&ee.mapping===ul?ee.image.height:null,oe=m[S.type];S.precision!==null&&(d=r.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let N=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,z=N!==void 0?N.length:0,ie=0;B.morphAttributes.position!==void 0&&(ie=1),B.morphAttributes.normal!==void 0&&(ie=2),B.morphAttributes.color!==void 0&&(ie=3);let Me,G,ae,ue;if(oe){let vt=er[oe];Me=vt.vertexShader,G=vt.fragmentShader}else Me=S.vertexShader,G=S.fragmentShader,c.update(S),ae=c.getVertexShaderID(S),ue=c.getFragmentShaderID(S);let ve=n.getRenderTarget(),Z=n.state.buffers.depth.getReversed(),le=P.isInstancedMesh===!0,pe=P.isBatchedMesh===!0,ge=!!S.map,Le=!!S.matcap,Ae=!!ee,q=!!S.aoMap,st=!!S.lightMap,qe=!!S.bumpMap,re=!!S.normalMap,X=!!S.displacementMap,J=!!S.emissiveMap,Ce=!!S.metalnessMap,C=!!S.roughnessMap,T=S.anisotropy>0,j=S.clearcoat>0,xe=S.dispersion>0,we=S.iridescence>0,me=S.sheen>0,We=S.transmission>0,Ue=T&&!!S.anisotropyMap,De=j&&!!S.clearcoatMap,Fe=j&&!!S.clearcoatNormalMap,Ne=j&&!!S.clearcoatRoughnessMap,Ye=we&&!!S.iridescenceMap,it=we&&!!S.iridescenceThicknessMap,ot=me&&!!S.sheenColorMap,Xe=me&&!!S.sheenRoughnessMap,ft=!!S.specularMap,ct=!!S.specularColorMap,Wt=!!S.specularIntensityMap,Q=We&&!!S.transmissionMap,He=We&&!!S.thicknessMap,D=!!S.gradientMap,ce=!!S.alphaMap,Te=S.alphaTest>0,Ie=!!S.alphaHash,ke=!!S.extensions,pt=Yr;S.toneMapped&&(ve===null||ve.isXRRenderTarget===!0)&&(pt=n.toneMapping);let Et={shaderID:oe,shaderType:S.type,shaderName:S.name,vertexShader:Me,fragmentShader:G,defines:S.defines,customVertexShaderID:ae,customFragmentShaderID:ue,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:pe,batchingColor:pe&&P._colorsTexture!==null,instancing:le,instancingColor:le&&P.instanceColor!==null,instancingMorph:le&&P.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ve===null?n.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:ii,alphaToCoverage:!!S.alphaToCoverage,map:ge,matcap:Le,envMap:Ae,envMapMode:Ae&&ee.mapping,envMapCubeUVHeight:W,aoMap:q,lightMap:st,bumpMap:qe,normalMap:re,displacementMap:f&&X,emissiveMap:J,normalMapObjectSpace:re&&S.normalMapType===ox,normalMapTangentSpace:re&&S.normalMapType===Jm,metalnessMap:Ce,roughnessMap:C,anisotropy:T,anisotropyMap:Ue,clearcoat:j,clearcoatMap:De,clearcoatNormalMap:Fe,clearcoatRoughnessMap:Ne,dispersion:xe,iridescence:we,iridescenceMap:Ye,iridescenceThicknessMap:it,sheen:me,sheenColorMap:ot,sheenRoughnessMap:Xe,specularMap:ft,specularColorMap:ct,specularIntensityMap:Wt,transmission:We,transmissionMap:Q,thicknessMap:He,gradientMap:D,opaque:S.transparent===!1&&S.blending===mo&&S.alphaToCoverage===!1,alphaMap:ce,alphaTest:Te,alphaHash:Ie,combine:S.combine,mapUv:ge&&x(S.map.channel),aoMapUv:q&&x(S.aoMap.channel),lightMapUv:st&&x(S.lightMap.channel),bumpMapUv:qe&&x(S.bumpMap.channel),normalMapUv:re&&x(S.normalMap.channel),displacementMapUv:X&&x(S.displacementMap.channel),emissiveMapUv:J&&x(S.emissiveMap.channel),metalnessMapUv:Ce&&x(S.metalnessMap.channel),roughnessMapUv:C&&x(S.roughnessMap.channel),anisotropyMapUv:Ue&&x(S.anisotropyMap.channel),clearcoatMapUv:De&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:Fe&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ne&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ye&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:it&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Xe&&x(S.sheenRoughnessMap.channel),specularMapUv:ft&&x(S.specularMap.channel),specularColorMapUv:ct&&x(S.specularColorMap.channel),specularIntensityMapUv:Wt&&x(S.specularIntensityMap.channel),transmissionMapUv:Q&&x(S.transmissionMap.channel),thicknessMapUv:He&&x(S.thicknessMap.channel),alphaMapUv:ce&&x(S.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(re||T),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!B.attributes.uv&&(ge||ce),fog:!!k,useFog:S.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Z,skinning:P.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:ie,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&O.length>0,shadowMapType:n.shadowMap.type,toneMapping:pt,decodeVideoTexture:ge&&S.map.isVideoTexture===!0&&Ot.getTransfer(S.map.colorSpace)===rn,decodeVideoTextureEmissive:J&&S.emissiveMap.isVideoTexture===!0&&Ot.getTransfer(S.emissiveMap.colorSpace)===rn,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===hi,flipSided:S.side===$n,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ke&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&S.extensions.multiDraw===!0||pe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Et.vertexUv1s=l.has(1),Et.vertexUv2s=l.has(2),Et.vertexUv3s=l.has(3),l.clear(),Et}function p(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let O in S.defines)M.push(O),M.push(S.defines[O]);return S.isRawShaderMaterial===!1&&(y(M,S),w(M,S),M.push(n.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function y(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function w(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){let M=m[S.type],O;if(M){let L=er[M];O=$x.clone(L.uniforms)}else O=S.uniforms;return O}function R(S,M){let O;for(let L=0,P=h.length;L<P;L++){let k=h[L];if(k.cacheKey===M){O=k,++O.usedTimes;break}}return O===void 0&&(O=new tM(n,M,S,s),h.push(O)),O}function A(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function E(S){c.remove(S)}function U(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:R,releaseProgram:A,releaseShaderCache:E,programs:h,dispose:U}}function rM(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function sM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function mm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function gm(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(u,f,d,m,x,g){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},n[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),e++,p}function a(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?i.push(p):d.transparent===!0?r.push(p):t.push(p)}function c(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?i.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||sM),i.length>1&&i.sort(f||mm),r.length>1&&r.sort(f||mm)}function h(){for(let u=e,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:h,sort:l}}function oM(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new gm,n.set(i,[o])):r>=s.length?(o=new gm,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function aM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new K,color:new gt};break;case"SpotLight":t={position:new K,direction:new K,color:new gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new K,color:new gt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new K,skyColor:new gt,groundColor:new gt};break;case"RectAreaLight":t={color:new gt,position:new K,halfWidth:new K,halfHeight:new K};break}return n[e.id]=t,t}}}function cM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var lM=0;function hM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function uM(n){let e=new aM,t=cM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new K);let r=new K,s=new yt,o=new yt;function a(l){let h=0,u=0,f=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,y=0,w=0,_=0,R=0,A=0,E=0;l.sort(hM);for(let S=0,M=l.length;S<M;S++){let O=l[S],L=O.color,P=O.intensity,k=O.distance,B=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)h+=L.r*P,u+=L.g*P,f+=L.b*P;else if(O.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(O.sh.coefficients[V],P);E++}else if(O.isDirectionalLight){let V=e.get(O);if(V.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let ee=O.shadow,W=t.get(O);W.shadowIntensity=ee.intensity,W.shadowBias=ee.bias,W.shadowNormalBias=ee.normalBias,W.shadowRadius=ee.radius,W.shadowMapSize=ee.mapSize,i.directionalShadow[d]=W,i.directionalShadowMap[d]=B,i.directionalShadowMatrix[d]=O.shadow.matrix,y++}i.directional[d]=V,d++}else if(O.isSpotLight){let V=e.get(O);V.position.setFromMatrixPosition(O.matrixWorld),V.color.copy(L).multiplyScalar(P),V.distance=k,V.coneCos=Math.cos(O.angle),V.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),V.decay=O.decay,i.spot[x]=V;let ee=O.shadow;if(O.map&&(i.spotLightMap[R]=O.map,R++,ee.updateMatrices(O),O.castShadow&&A++),i.spotLightMatrix[x]=ee.matrix,O.castShadow){let W=t.get(O);W.shadowIntensity=ee.intensity,W.shadowBias=ee.bias,W.shadowNormalBias=ee.normalBias,W.shadowRadius=ee.radius,W.shadowMapSize=ee.mapSize,i.spotShadow[x]=W,i.spotShadowMap[x]=B,_++}x++}else if(O.isRectAreaLight){let V=e.get(O);V.color.copy(L).multiplyScalar(P),V.halfWidth.set(O.width*.5,0,0),V.halfHeight.set(0,O.height*.5,0),i.rectArea[g]=V,g++}else if(O.isPointLight){let V=e.get(O);if(V.color.copy(O.color).multiplyScalar(O.intensity),V.distance=O.distance,V.decay=O.decay,O.castShadow){let ee=O.shadow,W=t.get(O);W.shadowIntensity=ee.intensity,W.shadowBias=ee.bias,W.shadowNormalBias=ee.normalBias,W.shadowRadius=ee.radius,W.shadowMapSize=ee.mapSize,W.shadowCameraNear=ee.camera.near,W.shadowCameraFar=ee.camera.far,i.pointShadow[m]=W,i.pointShadowMap[m]=B,i.pointShadowMatrix[m]=O.shadow.matrix,w++}i.point[m]=V,m++}else if(O.isHemisphereLight){let V=e.get(O);V.skyColor.copy(O.color).multiplyScalar(P),V.groundColor.copy(O.groundColor).multiplyScalar(P),i.hemi[p]=V,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=$e.LTC_FLOAT_1,i.rectAreaLTC2=$e.LTC_FLOAT_2):(i.rectAreaLTC1=$e.LTC_HALF_1,i.rectAreaLTC2=$e.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let U=i.hash;(U.directionalLength!==d||U.pointLength!==m||U.spotLength!==x||U.rectAreaLength!==g||U.hemiLength!==p||U.numDirectionalShadows!==y||U.numPointShadows!==w||U.numSpotShadows!==_||U.numSpotMaps!==R||U.numLightProbes!==E)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=_+R-A,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=E,U.directionalLength=d,U.pointLength=m,U.spotLength=x,U.rectAreaLength=g,U.hemiLength=p,U.numDirectionalShadows=y,U.numPointShadows=w,U.numSpotShadows=_,U.numSpotMaps=R,U.numLightProbes=E,i.version=lM++)}function c(l,h){let u=0,f=0,d=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){let w=l[p];if(w.isDirectionalLight){let _=i.directional[u];_.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(g),u++}else if(w.isSpotLight){let _=i.spot[d];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(g),d++}else if(w.isRectAreaLight){let _=i.rectArea[m];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(g),o.identity(),s.copy(w.matrixWorld),s.premultiply(g),o.extractRotation(s),_.halfWidth.set(w.width*.5,0,0),_.halfHeight.set(0,w.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(w.isPointLight){let _=i.point[f];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(g),f++}else if(w.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(w.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:i}}function xm(n){let e=new uM(n),t=[],i=[];function r(h){l.camera=h,t.length=0,i.length=0}function s(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function fM(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new xm(n),e.set(r,[a])):s>=o.length?(a=new xm(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Cu=class extends fi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=rx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Iu=class extends fi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},dM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function mM(n,e,t){let i=new ba,r=new xt,s=new xt,o=new Zt,a=new Cu({depthPacking:sx}),c=new Iu,l={},h=t.maxTextureSize,u={[nr]:$n,[$n]:nr,[hi]:hi},f=new Fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:dM,fragmentShader:pM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new wn;m.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ft(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bm;let p=this.type;this.render=function(A,E,U){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;let S=n.getRenderTarget(),M=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),L=n.state;L.setBlending($r),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let P=p!==xr&&this.type===xr,k=p===xr&&this.type!==xr;for(let B=0,V=A.length;B<V;B++){let ee=A[B],W=ee.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;r.copy(W.mapSize);let oe=W.getFrameExtents();if(r.multiply(oe),s.copy(W.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/oe.x),r.x=s.x*oe.x,W.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/oe.y),r.y=s.y*oe.y,W.mapSize.y=s.y)),W.map===null||P===!0||k===!0){let z=this.type!==xr?{minFilter:ni,magFilter:ni}:{};W.map!==null&&W.map.dispose(),W.map=new Qi(r.x,r.y,z),W.map.texture.name=ee.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();let N=W.getViewportCount();for(let z=0;z<N;z++){let ie=W.getViewport(z);o.set(s.x*ie.x,s.y*ie.y,s.x*ie.z,s.y*ie.w),L.viewport(o),W.updateMatrices(ee,z),i=W.getFrustum(),_(E,U,W.camera,ee,this.type)}W.isPointLightShadow!==!0&&this.type===xr&&y(W,U),W.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(S,M,O)};function y(A,E){let U=e.update(x);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Qi(r.x,r.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(E,null,U,f,x,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(E,null,U,d,x,null)}function w(A,E,U,S){let M=null,O=U.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(O!==void 0)M=O;else if(M=U.isPointLight===!0?c:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let L=M.uuid,P=E.uuid,k=l[L];k===void 0&&(k={},l[L]=k);let B=k[P];B===void 0&&(B=M.clone(),k[P]=B,E.addEventListener("dispose",R)),M=B}if(M.visible=E.visible,M.wireframe=E.wireframe,S===xr?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:u[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,U.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let L=n.properties.get(M);L.light=U}return M}function _(A,E,U,S,M){if(A.visible===!1)return;if(A.layers.test(E.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===xr)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,A.matrixWorld);let P=e.update(A),k=A.material;if(Array.isArray(k)){let B=P.groups;for(let V=0,ee=B.length;V<ee;V++){let W=B[V],oe=k[W.materialIndex];if(oe&&oe.visible){let N=w(A,oe,S,M);A.onBeforeShadow(n,A,E,U,P,N,W),n.renderBufferDirect(U,null,P,N,A,W),A.onAfterShadow(n,A,E,U,P,N,W)}}}else if(k.visible){let B=w(A,k,S,M);A.onBeforeShadow(n,A,E,U,P,B,null),n.renderBufferDirect(U,null,P,B,A,null),A.onAfterShadow(n,A,E,U,P,B,null)}}let L=A.children;for(let P=0,k=L.length;P<k;P++)_(L[P],E,U,S,M)}function R(A){A.target.removeEventListener("dispose",R);for(let U in l){let S=l[U],M=A.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var gM={[Oh]:Fh,[kh]:Hh,[Bh]:Vh,[_o]:zh,[Fh]:Oh,[Hh]:kh,[Vh]:Bh,[zh]:_o};function xM(n,e){function t(){let Q=!1,He=new Zt,D=null,ce=new Zt(0,0,0,0);return{setMask:function(Te){D!==Te&&!Q&&(n.colorMask(Te,Te,Te,Te),D=Te)},setLocked:function(Te){Q=Te},setClear:function(Te,Ie,ke,pt,Et){Et===!0&&(Te*=pt,Ie*=pt,ke*=pt),He.set(Te,Ie,ke,pt),ce.equals(He)===!1&&(n.clearColor(Te,Ie,ke,pt),ce.copy(He))},reset:function(){Q=!1,D=null,ce.set(-1,0,0,0)}}}function i(){let Q=!1,He=!1,D=null,ce=null,Te=null;return{setReversed:function(Ie){if(He!==Ie){let ke=e.get("EXT_clip_control");He?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT);let pt=Te;Te=null,this.setClear(pt)}He=Ie},getReversed:function(){return He},setTest:function(Ie){Ie?ve(n.DEPTH_TEST):Z(n.DEPTH_TEST)},setMask:function(Ie){D!==Ie&&!Q&&(n.depthMask(Ie),D=Ie)},setFunc:function(Ie){if(He&&(Ie=gM[Ie]),ce!==Ie){switch(Ie){case Oh:n.depthFunc(n.NEVER);break;case Fh:n.depthFunc(n.ALWAYS);break;case kh:n.depthFunc(n.LESS);break;case _o:n.depthFunc(n.LEQUAL);break;case Bh:n.depthFunc(n.EQUAL);break;case zh:n.depthFunc(n.GEQUAL);break;case Hh:n.depthFunc(n.GREATER);break;case Vh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ce=Ie}},setLocked:function(Ie){Q=Ie},setClear:function(Ie){Te!==Ie&&(He&&(Ie=1-Ie),n.clearDepth(Ie),Te=Ie)},reset:function(){Q=!1,D=null,ce=null,Te=null,He=!1}}}function r(){let Q=!1,He=null,D=null,ce=null,Te=null,Ie=null,ke=null,pt=null,Et=null;return{setTest:function(vt){Q||(vt?ve(n.STENCIL_TEST):Z(n.STENCIL_TEST))},setMask:function(vt){He!==vt&&!Q&&(n.stencilMask(vt),He=vt)},setFunc:function(vt,tn,je){(D!==vt||ce!==tn||Te!==je)&&(n.stencilFunc(vt,tn,je),D=vt,ce=tn,Te=je)},setOp:function(vt,tn,je){(Ie!==vt||ke!==tn||pt!==je)&&(n.stencilOp(vt,tn,je),Ie=vt,ke=tn,pt=je)},setLocked:function(vt){Q=vt},setClear:function(vt){Et!==vt&&(n.clearStencil(vt),Et=vt)},reset:function(){Q=!1,He=null,D=null,ce=null,Te=null,Ie=null,ke=null,pt=null,Et=null}}}let s=new t,o=new i,a=new r,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,y=null,w=null,_=null,R=null,A=null,E=new gt(0,0,0),U=0,S=!1,M=null,O=null,L=null,P=null,k=null,B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,ee=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=ee>=1):W.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=ee>=2);let oe=null,N={},z=n.getParameter(n.SCISSOR_BOX),ie=n.getParameter(n.VIEWPORT),Me=new Zt().fromArray(z),G=new Zt().fromArray(ie);function ae(Q,He,D,ce){let Te=new Uint8Array(4),Ie=n.createTexture();n.bindTexture(Q,Ie),n.texParameteri(Q,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Q,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ke=0;ke<D;ke++)Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?n.texImage3D(He,0,n.RGBA,1,1,ce,0,n.RGBA,n.UNSIGNED_BYTE,Te):n.texImage2D(He+ke,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Te);return Ie}let ue={};ue[n.TEXTURE_2D]=ae(n.TEXTURE_2D,n.TEXTURE_2D,1),ue[n.TEXTURE_CUBE_MAP]=ae(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[n.TEXTURE_2D_ARRAY]=ae(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ue[n.TEXTURE_3D]=ae(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ve(n.DEPTH_TEST),o.setFunc(_o),qe(!1),re(_p),ve(n.CULL_FACE),q($r);function ve(Q){h[Q]!==!0&&(n.enable(Q),h[Q]=!0)}function Z(Q){h[Q]!==!1&&(n.disable(Q),h[Q]=!1)}function le(Q,He){return u[Q]!==He?(n.bindFramebuffer(Q,He),u[Q]=He,Q===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=He),Q===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=He),!0):!1}function pe(Q,He){let D=d,ce=!1;if(Q){D=f.get(He),D===void 0&&(D=[],f.set(He,D));let Te=Q.textures;if(D.length!==Te.length||D[0]!==n.COLOR_ATTACHMENT0){for(let Ie=0,ke=Te.length;Ie<ke;Ie++)D[Ie]=n.COLOR_ATTACHMENT0+Ie;D.length=Te.length,ce=!0}}else D[0]!==n.BACK&&(D[0]=n.BACK,ce=!0);ce&&n.drawBuffers(D)}function ge(Q){return m!==Q?(n.useProgram(Q),m=Q,!0):!1}let Le={[Es]:n.FUNC_ADD,[Pg]:n.FUNC_SUBTRACT,[Lg]:n.FUNC_REVERSE_SUBTRACT};Le[Dg]=n.MIN,Le[Ug]=n.MAX;let Ae={[Ng]:n.ZERO,[Og]:n.ONE,[Fg]:n.SRC_COLOR,[Uh]:n.SRC_ALPHA,[Gg]:n.SRC_ALPHA_SATURATE,[Hg]:n.DST_COLOR,[Bg]:n.DST_ALPHA,[kg]:n.ONE_MINUS_SRC_COLOR,[Nh]:n.ONE_MINUS_SRC_ALPHA,[Vg]:n.ONE_MINUS_DST_COLOR,[zg]:n.ONE_MINUS_DST_ALPHA,[Wg]:n.CONSTANT_COLOR,[Xg]:n.ONE_MINUS_CONSTANT_COLOR,[qg]:n.CONSTANT_ALPHA,[$g]:n.ONE_MINUS_CONSTANT_ALPHA};function q(Q,He,D,ce,Te,Ie,ke,pt,Et,vt){if(Q===$r){x===!0&&(Z(n.BLEND),x=!1);return}if(x===!1&&(ve(n.BLEND),x=!0),Q!==Ig){if(Q!==g||vt!==S){if((p!==Es||_!==Es)&&(n.blendEquation(n.FUNC_ADD),p=Es,_=Es),vt)switch(Q){case mo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ir:n.blendFunc(n.ONE,n.ONE);break;case yp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Mp:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}else switch(Q){case mo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ir:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case yp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Mp:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}y=null,w=null,R=null,A=null,E.set(0,0,0),U=0,g=Q,S=vt}return}Te=Te||He,Ie=Ie||D,ke=ke||ce,(He!==p||Te!==_)&&(n.blendEquationSeparate(Le[He],Le[Te]),p=He,_=Te),(D!==y||ce!==w||Ie!==R||ke!==A)&&(n.blendFuncSeparate(Ae[D],Ae[ce],Ae[Ie],Ae[ke]),y=D,w=ce,R=Ie,A=ke),(pt.equals(E)===!1||Et!==U)&&(n.blendColor(pt.r,pt.g,pt.b,Et),E.copy(pt),U=Et),g=Q,S=!1}function st(Q,He){Q.side===hi?Z(n.CULL_FACE):ve(n.CULL_FACE);let D=Q.side===$n;He&&(D=!D),qe(D),Q.blending===mo&&Q.transparent===!1?q($r):q(Q.blending,Q.blendEquation,Q.blendSrc,Q.blendDst,Q.blendEquationAlpha,Q.blendSrcAlpha,Q.blendDstAlpha,Q.blendColor,Q.blendAlpha,Q.premultipliedAlpha),o.setFunc(Q.depthFunc),o.setTest(Q.depthTest),o.setMask(Q.depthWrite),s.setMask(Q.colorWrite);let ce=Q.stencilWrite;a.setTest(ce),ce&&(a.setMask(Q.stencilWriteMask),a.setFunc(Q.stencilFunc,Q.stencilRef,Q.stencilFuncMask),a.setOp(Q.stencilFail,Q.stencilZFail,Q.stencilZPass)),J(Q.polygonOffset,Q.polygonOffsetFactor,Q.polygonOffsetUnits),Q.alphaToCoverage===!0?ve(n.SAMPLE_ALPHA_TO_COVERAGE):Z(n.SAMPLE_ALPHA_TO_COVERAGE)}function qe(Q){M!==Q&&(Q?n.frontFace(n.CW):n.frontFace(n.CCW),M=Q)}function re(Q){Q!==Eg?(ve(n.CULL_FACE),Q!==O&&(Q===_p?n.cullFace(n.BACK):Q===Rg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Z(n.CULL_FACE),O=Q}function X(Q){Q!==L&&(V&&n.lineWidth(Q),L=Q)}function J(Q,He,D){Q?(ve(n.POLYGON_OFFSET_FILL),(P!==He||k!==D)&&(n.polygonOffset(He,D),P=He,k=D)):Z(n.POLYGON_OFFSET_FILL)}function Ce(Q){Q?ve(n.SCISSOR_TEST):Z(n.SCISSOR_TEST)}function C(Q){Q===void 0&&(Q=n.TEXTURE0+B-1),oe!==Q&&(n.activeTexture(Q),oe=Q)}function T(Q,He,D){D===void 0&&(oe===null?D=n.TEXTURE0+B-1:D=oe);let ce=N[D];ce===void 0&&(ce={type:void 0,texture:void 0},N[D]=ce),(ce.type!==Q||ce.texture!==He)&&(oe!==D&&(n.activeTexture(D),oe=D),n.bindTexture(Q,He||ue[Q]),ce.type=Q,ce.texture=He)}function j(){let Q=N[oe];Q!==void 0&&Q.type!==void 0&&(n.bindTexture(Q.type,null),Q.type=void 0,Q.texture=void 0)}function xe(){try{n.compressedTexImage2D.apply(n,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function we(){try{n.compressedTexImage3D.apply(n,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function me(){try{n.texSubImage2D.apply(n,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function We(){try{n.texSubImage3D.apply(n,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Ue(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function De(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Fe(){try{n.texStorage2D.apply(n,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Ne(){try{n.texStorage3D.apply(n,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Ye(){try{n.texImage2D.apply(n,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function it(){try{n.texImage3D.apply(n,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function ot(Q){Me.equals(Q)===!1&&(n.scissor(Q.x,Q.y,Q.z,Q.w),Me.copy(Q))}function Xe(Q){G.equals(Q)===!1&&(n.viewport(Q.x,Q.y,Q.z,Q.w),G.copy(Q))}function ft(Q,He){let D=l.get(He);D===void 0&&(D=new WeakMap,l.set(He,D));let ce=D.get(Q);ce===void 0&&(ce=n.getUniformBlockIndex(He,Q.name),D.set(Q,ce))}function ct(Q,He){let ce=l.get(He).get(Q);c.get(He)!==ce&&(n.uniformBlockBinding(He,ce,Q.__bindingPointIndex),c.set(He,ce))}function Wt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},oe=null,N={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,y=null,w=null,_=null,R=null,A=null,E=new gt(0,0,0),U=0,S=!1,M=null,O=null,L=null,P=null,k=null,Me.set(0,0,n.canvas.width,n.canvas.height),G.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ve,disable:Z,bindFramebuffer:le,drawBuffers:pe,useProgram:ge,setBlending:q,setMaterial:st,setFlipSided:qe,setCullFace:re,setLineWidth:X,setPolygonOffset:J,setScissorTest:Ce,activeTexture:C,bindTexture:T,unbindTexture:j,compressedTexImage2D:xe,compressedTexImage3D:we,texImage2D:Ye,texImage3D:it,updateUBOMapping:ft,uniformBlockBinding:ct,texStorage2D:Fe,texStorage3D:Ne,texSubImage2D:me,texSubImage3D:We,compressedTexSubImage2D:Ue,compressedTexSubImage3D:De,scissor:ot,viewport:Xe,reset:Wt}}function vm(n,e,t,i){let r=vM(i);switch(t){case Xm:return n*e;case $m:return n*e;case Ym:return n*e*2;case Ju:return n*e/r.components*r.byteLength;case Qu:return n*e/r.components*r.byteLength;case Km:return n*e*2/r.components*r.byteLength;case ef:return n*e*2/r.components*r.byteLength;case qm:return n*e*3/r.components*r.byteLength;case Ii:return n*e*4/r.components*r.byteLength;case tf:return n*e*4/r.components*r.byteLength;case Nc:case Oc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Fc:case kc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case qh:case Yh:return Math.max(n,16)*Math.max(e,8)/4;case Xh:case $h:return Math.max(n,8)*Math.max(e,8)/2;case Kh:case Zh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case jh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Jh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Qh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case eu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case tu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case nu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case iu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ru:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case su:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ou:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case au:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case cu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case lu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case hu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case uu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Bc:case fu:case du:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Zm:case pu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case mu:case gu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function vM(n){switch(n){case br:case Vm:return{byteLength:1,components:1};case ya:case Gm:case ks:return{byteLength:2,components:1};case Zu:case ju:return{byteLength:2,components:4};case Is:case Ku:case ji:return{byteLength:4,components:1};case Wm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function _M(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new xt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,T){return d?new OffscreenCanvas(C,T):Ma("canvas")}function x(C,T,j){let xe=1,we=Ce(C);if((we.width>j||we.height>j)&&(xe=j/Math.max(we.width,we.height)),xe<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let me=Math.floor(xe*we.width),We=Math.floor(xe*we.height);u===void 0&&(u=m(me,We));let Ue=T?m(me,We):u;return Ue.width=me,Ue.height=We,Ue.getContext("2d").drawImage(C,0,0,me,We),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+we.width+"x"+we.height+") to ("+me+"x"+We+")."),Ue}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+we.width+"x"+we.height+")."),C;return C}function g(C){return C.generateMipmaps}function p(C){n.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(C,T,j,xe,we=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let me=T;if(T===n.RED&&(j===n.FLOAT&&(me=n.R32F),j===n.HALF_FLOAT&&(me=n.R16F),j===n.UNSIGNED_BYTE&&(me=n.R8)),T===n.RED_INTEGER&&(j===n.UNSIGNED_BYTE&&(me=n.R8UI),j===n.UNSIGNED_SHORT&&(me=n.R16UI),j===n.UNSIGNED_INT&&(me=n.R32UI),j===n.BYTE&&(me=n.R8I),j===n.SHORT&&(me=n.R16I),j===n.INT&&(me=n.R32I)),T===n.RG&&(j===n.FLOAT&&(me=n.RG32F),j===n.HALF_FLOAT&&(me=n.RG16F),j===n.UNSIGNED_BYTE&&(me=n.RG8)),T===n.RG_INTEGER&&(j===n.UNSIGNED_BYTE&&(me=n.RG8UI),j===n.UNSIGNED_SHORT&&(me=n.RG16UI),j===n.UNSIGNED_INT&&(me=n.RG32UI),j===n.BYTE&&(me=n.RG8I),j===n.SHORT&&(me=n.RG16I),j===n.INT&&(me=n.RG32I)),T===n.RGB_INTEGER&&(j===n.UNSIGNED_BYTE&&(me=n.RGB8UI),j===n.UNSIGNED_SHORT&&(me=n.RGB16UI),j===n.UNSIGNED_INT&&(me=n.RGB32UI),j===n.BYTE&&(me=n.RGB8I),j===n.SHORT&&(me=n.RGB16I),j===n.INT&&(me=n.RGB32I)),T===n.RGBA_INTEGER&&(j===n.UNSIGNED_BYTE&&(me=n.RGBA8UI),j===n.UNSIGNED_SHORT&&(me=n.RGBA16UI),j===n.UNSIGNED_INT&&(me=n.RGBA32UI),j===n.BYTE&&(me=n.RGBA8I),j===n.SHORT&&(me=n.RGBA16I),j===n.INT&&(me=n.RGBA32I)),T===n.RGB&&j===n.UNSIGNED_INT_5_9_9_9_REV&&(me=n.RGB9_E5),T===n.RGBA){let We=we?dl:Ot.getTransfer(xe);j===n.FLOAT&&(me=n.RGBA32F),j===n.HALF_FLOAT&&(me=n.RGBA16F),j===n.UNSIGNED_BYTE&&(me=We===rn?n.SRGB8_ALPHA8:n.RGBA8),j===n.UNSIGNED_SHORT_4_4_4_4&&(me=n.RGBA4),j===n.UNSIGNED_SHORT_5_5_5_1&&(me=n.RGB5_A1)}return(me===n.R16F||me===n.R32F||me===n.RG16F||me===n.RG32F||me===n.RGBA16F||me===n.RGBA32F)&&e.get("EXT_color_buffer_float"),me}function _(C,T){let j;return C?T===null||T===Is||T===bo?j=n.DEPTH24_STENCIL8:T===ji?j=n.DEPTH32F_STENCIL8:T===ya&&(j=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Is||T===bo?j=n.DEPTH_COMPONENT24:T===ji?j=n.DEPTH_COMPONENT32F:T===ya&&(j=n.DEPTH_COMPONENT16),j}function R(C,T){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==ni&&C.minFilter!==ui?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function A(C){let T=C.target;T.removeEventListener("dispose",A),U(T),T.isVideoTexture&&h.delete(T)}function E(C){let T=C.target;T.removeEventListener("dispose",E),M(T)}function U(C){let T=i.get(C);if(T.__webglInit===void 0)return;let j=C.source,xe=f.get(j);if(xe){let we=xe[T.__cacheKey];we.usedTimes--,we.usedTimes===0&&S(C),Object.keys(xe).length===0&&f.delete(j)}i.remove(C)}function S(C){let T=i.get(C);n.deleteTexture(T.__webglTexture);let j=C.source,xe=f.get(j);delete xe[T.__cacheKey],o.memory.textures--}function M(C){let T=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let xe=0;xe<6;xe++){if(Array.isArray(T.__webglFramebuffer[xe]))for(let we=0;we<T.__webglFramebuffer[xe].length;we++)n.deleteFramebuffer(T.__webglFramebuffer[xe][we]);else n.deleteFramebuffer(T.__webglFramebuffer[xe]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[xe])}else{if(Array.isArray(T.__webglFramebuffer))for(let xe=0;xe<T.__webglFramebuffer.length;xe++)n.deleteFramebuffer(T.__webglFramebuffer[xe]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let xe=0;xe<T.__webglColorRenderbuffer.length;xe++)T.__webglColorRenderbuffer[xe]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[xe]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let j=C.textures;for(let xe=0,we=j.length;xe<we;xe++){let me=i.get(j[xe]);me.__webglTexture&&(n.deleteTexture(me.__webglTexture),o.memory.textures--),i.remove(j[xe])}i.remove(C)}let O=0;function L(){O=0}function P(){let C=O;return C>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),O+=1,C}function k(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function B(C,T){let j=i.get(C);if(C.isVideoTexture&&X(C),C.isRenderTargetTexture===!1&&C.version>0&&j.__version!==C.version){let xe=C.image;if(xe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(j,C,T);return}}t.bindTexture(n.TEXTURE_2D,j.__webglTexture,n.TEXTURE0+T)}function V(C,T){let j=i.get(C);if(C.version>0&&j.__version!==C.version){G(j,C,T);return}t.bindTexture(n.TEXTURE_2D_ARRAY,j.__webglTexture,n.TEXTURE0+T)}function ee(C,T){let j=i.get(C);if(C.version>0&&j.__version!==C.version){G(j,C,T);return}t.bindTexture(n.TEXTURE_3D,j.__webglTexture,n.TEXTURE0+T)}function W(C,T){let j=i.get(C);if(C.version>0&&j.__version!==C.version){ae(j,C,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+T)}let oe={[Cs]:n.REPEAT,[_r]:n.CLAMP_TO_EDGE,[_a]:n.MIRRORED_REPEAT},N={[ni]:n.NEAREST,[Yu]:n.NEAREST_MIPMAP_NEAREST,[fo]:n.NEAREST_MIPMAP_LINEAR,[ui]:n.LINEAR,[ma]:n.LINEAR_MIPMAP_NEAREST,[tr]:n.LINEAR_MIPMAP_LINEAR},z={[ax]:n.NEVER,[dx]:n.ALWAYS,[cx]:n.LESS,[Qm]:n.LEQUAL,[lx]:n.EQUAL,[fx]:n.GEQUAL,[hx]:n.GREATER,[ux]:n.NOTEQUAL};function ie(C,T){if(T.type===ji&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===ui||T.magFilter===ma||T.magFilter===fo||T.magFilter===tr||T.minFilter===ui||T.minFilter===ma||T.minFilter===fo||T.minFilter===tr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,oe[T.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,oe[T.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,oe[T.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,N[T.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,N[T.minFilter]),T.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,z[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===ni||T.minFilter!==fo&&T.minFilter!==tr||T.type===ji&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Me(C,T){let j=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",A));let xe=T.source,we=f.get(xe);we===void 0&&(we={},f.set(xe,we));let me=k(T);if(me!==C.__cacheKey){we[me]===void 0&&(we[me]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,j=!0),we[me].usedTimes++;let We=we[C.__cacheKey];We!==void 0&&(we[C.__cacheKey].usedTimes--,We.usedTimes===0&&S(T)),C.__cacheKey=me,C.__webglTexture=we[me].texture}return j}function G(C,T,j){let xe=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(xe=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(xe=n.TEXTURE_3D);let we=Me(C,T),me=T.source;t.bindTexture(xe,C.__webglTexture,n.TEXTURE0+j);let We=i.get(me);if(me.version!==We.__version||we===!0){t.activeTexture(n.TEXTURE0+j);let Ue=Ot.getPrimaries(Ot.workingColorSpace),De=T.colorSpace===Wr?null:Ot.getPrimaries(T.colorSpace),Fe=T.colorSpace===Wr||Ue===De?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let Ne=x(T.image,!1,r.maxTextureSize);Ne=J(T,Ne);let Ye=s.convert(T.format,T.colorSpace),it=s.convert(T.type),ot=w(T.internalFormat,Ye,it,T.colorSpace,T.isVideoTexture);ie(xe,T);let Xe,ft=T.mipmaps,ct=T.isVideoTexture!==!0,Wt=We.__version===void 0||we===!0,Q=me.dataReady,He=R(T,Ne);if(T.isDepthTexture)ot=_(T.format===So,T.type),Wt&&(ct?t.texStorage2D(n.TEXTURE_2D,1,ot,Ne.width,Ne.height):t.texImage2D(n.TEXTURE_2D,0,ot,Ne.width,Ne.height,0,Ye,it,null));else if(T.isDataTexture)if(ft.length>0){ct&&Wt&&t.texStorage2D(n.TEXTURE_2D,He,ot,ft[0].width,ft[0].height);for(let D=0,ce=ft.length;D<ce;D++)Xe=ft[D],ct?Q&&t.texSubImage2D(n.TEXTURE_2D,D,0,0,Xe.width,Xe.height,Ye,it,Xe.data):t.texImage2D(n.TEXTURE_2D,D,ot,Xe.width,Xe.height,0,Ye,it,Xe.data);T.generateMipmaps=!1}else ct?(Wt&&t.texStorage2D(n.TEXTURE_2D,He,ot,Ne.width,Ne.height),Q&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ne.width,Ne.height,Ye,it,Ne.data)):t.texImage2D(n.TEXTURE_2D,0,ot,Ne.width,Ne.height,0,Ye,it,Ne.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ct&&Wt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,He,ot,ft[0].width,ft[0].height,Ne.depth);for(let D=0,ce=ft.length;D<ce;D++)if(Xe=ft[D],T.format!==Ii)if(Ye!==null)if(ct){if(Q)if(T.layerUpdates.size>0){let Te=vm(Xe.width,Xe.height,T.format,T.type);for(let Ie of T.layerUpdates){let ke=Xe.data.subarray(Ie*Te/Xe.data.BYTES_PER_ELEMENT,(Ie+1)*Te/Xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,D,0,0,Ie,Xe.width,Xe.height,1,Ye,ke)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,D,0,0,0,Xe.width,Xe.height,Ne.depth,Ye,Xe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,D,ot,Xe.width,Xe.height,Ne.depth,0,Xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?Q&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,D,0,0,0,Xe.width,Xe.height,Ne.depth,Ye,it,Xe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,D,ot,Xe.width,Xe.height,Ne.depth,0,Ye,it,Xe.data)}else{ct&&Wt&&t.texStorage2D(n.TEXTURE_2D,He,ot,ft[0].width,ft[0].height);for(let D=0,ce=ft.length;D<ce;D++)Xe=ft[D],T.format!==Ii?Ye!==null?ct?Q&&t.compressedTexSubImage2D(n.TEXTURE_2D,D,0,0,Xe.width,Xe.height,Ye,Xe.data):t.compressedTexImage2D(n.TEXTURE_2D,D,ot,Xe.width,Xe.height,0,Xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?Q&&t.texSubImage2D(n.TEXTURE_2D,D,0,0,Xe.width,Xe.height,Ye,it,Xe.data):t.texImage2D(n.TEXTURE_2D,D,ot,Xe.width,Xe.height,0,Ye,it,Xe.data)}else if(T.isDataArrayTexture)if(ct){if(Wt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,He,ot,Ne.width,Ne.height,Ne.depth),Q)if(T.layerUpdates.size>0){let D=vm(Ne.width,Ne.height,T.format,T.type);for(let ce of T.layerUpdates){let Te=Ne.data.subarray(ce*D/Ne.data.BYTES_PER_ELEMENT,(ce+1)*D/Ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ce,Ne.width,Ne.height,1,Ye,it,Te)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Ne.width,Ne.height,Ne.depth,Ye,it,Ne.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ot,Ne.width,Ne.height,Ne.depth,0,Ye,it,Ne.data);else if(T.isData3DTexture)ct?(Wt&&t.texStorage3D(n.TEXTURE_3D,He,ot,Ne.width,Ne.height,Ne.depth),Q&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Ne.width,Ne.height,Ne.depth,Ye,it,Ne.data)):t.texImage3D(n.TEXTURE_3D,0,ot,Ne.width,Ne.height,Ne.depth,0,Ye,it,Ne.data);else if(T.isFramebufferTexture){if(Wt)if(ct)t.texStorage2D(n.TEXTURE_2D,He,ot,Ne.width,Ne.height);else{let D=Ne.width,ce=Ne.height;for(let Te=0;Te<He;Te++)t.texImage2D(n.TEXTURE_2D,Te,ot,D,ce,0,Ye,it,null),D>>=1,ce>>=1}}else if(ft.length>0){if(ct&&Wt){let D=Ce(ft[0]);t.texStorage2D(n.TEXTURE_2D,He,ot,D.width,D.height)}for(let D=0,ce=ft.length;D<ce;D++)Xe=ft[D],ct?Q&&t.texSubImage2D(n.TEXTURE_2D,D,0,0,Ye,it,Xe):t.texImage2D(n.TEXTURE_2D,D,ot,Ye,it,Xe);T.generateMipmaps=!1}else if(ct){if(Wt){let D=Ce(Ne);t.texStorage2D(n.TEXTURE_2D,He,ot,D.width,D.height)}Q&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ye,it,Ne)}else t.texImage2D(n.TEXTURE_2D,0,ot,Ye,it,Ne);g(T)&&p(xe),We.__version=me.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function ae(C,T,j){if(T.image.length!==6)return;let xe=Me(C,T),we=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+j);let me=i.get(we);if(we.version!==me.__version||xe===!0){t.activeTexture(n.TEXTURE0+j);let We=Ot.getPrimaries(Ot.workingColorSpace),Ue=T.colorSpace===Wr?null:Ot.getPrimaries(T.colorSpace),De=T.colorSpace===Wr||We===Ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let Fe=T.isCompressedTexture||T.image[0].isCompressedTexture,Ne=T.image[0]&&T.image[0].isDataTexture,Ye=[];for(let ce=0;ce<6;ce++)!Fe&&!Ne?Ye[ce]=x(T.image[ce],!0,r.maxCubemapSize):Ye[ce]=Ne?T.image[ce].image:T.image[ce],Ye[ce]=J(T,Ye[ce]);let it=Ye[0],ot=s.convert(T.format,T.colorSpace),Xe=s.convert(T.type),ft=w(T.internalFormat,ot,Xe,T.colorSpace),ct=T.isVideoTexture!==!0,Wt=me.__version===void 0||xe===!0,Q=we.dataReady,He=R(T,it);ie(n.TEXTURE_CUBE_MAP,T);let D;if(Fe){ct&&Wt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,He,ft,it.width,it.height);for(let ce=0;ce<6;ce++){D=Ye[ce].mipmaps;for(let Te=0;Te<D.length;Te++){let Ie=D[Te];T.format!==Ii?ot!==null?ct?Q&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Te,0,0,Ie.width,Ie.height,ot,Ie.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Te,ft,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ct?Q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Te,0,0,Ie.width,Ie.height,ot,Xe,Ie.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Te,ft,Ie.width,Ie.height,0,ot,Xe,Ie.data)}}}else{if(D=T.mipmaps,ct&&Wt){D.length>0&&He++;let ce=Ce(Ye[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,He,ft,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(Ne){ct?Q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Ye[ce].width,Ye[ce].height,ot,Xe,Ye[ce].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,ft,Ye[ce].width,Ye[ce].height,0,ot,Xe,Ye[ce].data);for(let Te=0;Te<D.length;Te++){let ke=D[Te].image[ce].image;ct?Q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Te+1,0,0,ke.width,ke.height,ot,Xe,ke.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Te+1,ft,ke.width,ke.height,0,ot,Xe,ke.data)}}else{ct?Q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,ot,Xe,Ye[ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,ft,ot,Xe,Ye[ce]);for(let Te=0;Te<D.length;Te++){let Ie=D[Te];ct?Q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Te+1,0,0,ot,Xe,Ie.image[ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Te+1,ft,ot,Xe,Ie.image[ce])}}}g(T)&&p(n.TEXTURE_CUBE_MAP),me.__version=we.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function ue(C,T,j,xe,we,me){let We=s.convert(j.format,j.colorSpace),Ue=s.convert(j.type),De=w(j.internalFormat,We,Ue,j.colorSpace),Fe=i.get(T),Ne=i.get(j);if(Ne.__renderTarget=T,!Fe.__hasExternalTextures){let Ye=Math.max(1,T.width>>me),it=Math.max(1,T.height>>me);we===n.TEXTURE_3D||we===n.TEXTURE_2D_ARRAY?t.texImage3D(we,me,De,Ye,it,T.depth,0,We,Ue,null):t.texImage2D(we,me,De,Ye,it,0,We,Ue,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),re(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xe,we,Ne.__webglTexture,0,qe(T)):(we===n.TEXTURE_2D||we>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&we<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,xe,we,Ne.__webglTexture,me),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ve(C,T,j){if(n.bindRenderbuffer(n.RENDERBUFFER,C),T.depthBuffer){let xe=T.depthTexture,we=xe&&xe.isDepthTexture?xe.type:null,me=_(T.stencilBuffer,we),We=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ue=qe(T);re(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ue,me,T.width,T.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ue,me,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,me,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,We,n.RENDERBUFFER,C)}else{let xe=T.textures;for(let we=0;we<xe.length;we++){let me=xe[we],We=s.convert(me.format,me.colorSpace),Ue=s.convert(me.type),De=w(me.internalFormat,We,Ue,me.colorSpace),Fe=qe(T);j&&re(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Fe,De,T.width,T.height):re(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Fe,De,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,De,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Z(C,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let xe=i.get(T.depthTexture);xe.__renderTarget=T,(!xe.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),B(T.depthTexture,0);let we=xe.__webglTexture,me=qe(T);if(T.depthTexture.format===go)re(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,we,0,me):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,we,0);else if(T.depthTexture.format===So)re(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,we,0,me):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,we,0);else throw new Error("Unknown depthTexture format")}function le(C){let T=i.get(C),j=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let xe=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),xe){let we=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,xe.removeEventListener("dispose",we)};xe.addEventListener("dispose",we),T.__depthDisposeCallback=we}T.__boundDepthTexture=xe}if(C.depthTexture&&!T.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");Z(T.__webglFramebuffer,C)}else if(j){T.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[xe]),T.__webglDepthbuffer[xe]===void 0)T.__webglDepthbuffer[xe]=n.createRenderbuffer(),ve(T.__webglDepthbuffer[xe],C,!1);else{let we=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=T.__webglDepthbuffer[xe];n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,we,n.RENDERBUFFER,me)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),ve(T.__webglDepthbuffer,C,!1);else{let xe=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,we),n.framebufferRenderbuffer(n.FRAMEBUFFER,xe,n.RENDERBUFFER,we)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function pe(C,T,j){let xe=i.get(C);T!==void 0&&ue(xe.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),j!==void 0&&le(C)}function ge(C){let T=C.texture,j=i.get(C),xe=i.get(T);C.addEventListener("dispose",E);let we=C.textures,me=C.isWebGLCubeRenderTarget===!0,We=we.length>1;if(We||(xe.__webglTexture===void 0&&(xe.__webglTexture=n.createTexture()),xe.__version=T.version,o.memory.textures++),me){j.__webglFramebuffer=[];for(let Ue=0;Ue<6;Ue++)if(T.mipmaps&&T.mipmaps.length>0){j.__webglFramebuffer[Ue]=[];for(let De=0;De<T.mipmaps.length;De++)j.__webglFramebuffer[Ue][De]=n.createFramebuffer()}else j.__webglFramebuffer[Ue]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){j.__webglFramebuffer=[];for(let Ue=0;Ue<T.mipmaps.length;Ue++)j.__webglFramebuffer[Ue]=n.createFramebuffer()}else j.__webglFramebuffer=n.createFramebuffer();if(We)for(let Ue=0,De=we.length;Ue<De;Ue++){let Fe=i.get(we[Ue]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&re(C)===!1){j.__webglMultisampledFramebuffer=n.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let Ue=0;Ue<we.length;Ue++){let De=we[Ue];j.__webglColorRenderbuffer[Ue]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,j.__webglColorRenderbuffer[Ue]);let Fe=s.convert(De.format,De.colorSpace),Ne=s.convert(De.type),Ye=w(De.internalFormat,Fe,Ne,De.colorSpace,C.isXRRenderTarget===!0),it=qe(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,it,Ye,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.RENDERBUFFER,j.__webglColorRenderbuffer[Ue])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(j.__webglDepthRenderbuffer=n.createRenderbuffer(),ve(j.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(me){t.bindTexture(n.TEXTURE_CUBE_MAP,xe.__webglTexture),ie(n.TEXTURE_CUBE_MAP,T);for(let Ue=0;Ue<6;Ue++)if(T.mipmaps&&T.mipmaps.length>0)for(let De=0;De<T.mipmaps.length;De++)ue(j.__webglFramebuffer[Ue][De],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,De);else ue(j.__webglFramebuffer[Ue],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0);g(T)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(We){for(let Ue=0,De=we.length;Ue<De;Ue++){let Fe=we[Ue],Ne=i.get(Fe);t.bindTexture(n.TEXTURE_2D,Ne.__webglTexture),ie(n.TEXTURE_2D,Fe),ue(j.__webglFramebuffer,C,Fe,n.COLOR_ATTACHMENT0+Ue,n.TEXTURE_2D,0),g(Fe)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let Ue=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Ue=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ue,xe.__webglTexture),ie(Ue,T),T.mipmaps&&T.mipmaps.length>0)for(let De=0;De<T.mipmaps.length;De++)ue(j.__webglFramebuffer[De],C,T,n.COLOR_ATTACHMENT0,Ue,De);else ue(j.__webglFramebuffer,C,T,n.COLOR_ATTACHMENT0,Ue,0);g(T)&&p(Ue),t.unbindTexture()}C.depthBuffer&&le(C)}function Le(C){let T=C.textures;for(let j=0,xe=T.length;j<xe;j++){let we=T[j];if(g(we)){let me=y(C),We=i.get(we).__webglTexture;t.bindTexture(me,We),p(me),t.unbindTexture()}}}let Ae=[],q=[];function st(C){if(C.samples>0){if(re(C)===!1){let T=C.textures,j=C.width,xe=C.height,we=n.COLOR_BUFFER_BIT,me=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,We=i.get(C),Ue=T.length>1;if(Ue)for(let De=0;De<T.length;De++)t.bindFramebuffer(n.FRAMEBUFFER,We.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,We.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,We.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,We.__webglFramebuffer);for(let De=0;De<T.length;De++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(we|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(we|=n.STENCIL_BUFFER_BIT)),Ue){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,We.__webglColorRenderbuffer[De]);let Fe=i.get(T[De]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Fe,0)}n.blitFramebuffer(0,0,j,xe,0,0,j,xe,we,n.NEAREST),c===!0&&(Ae.length=0,q.length=0,Ae.push(n.COLOR_ATTACHMENT0+De),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Ae.push(me),q.push(me),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,q)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ae))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ue)for(let De=0;De<T.length;De++){t.bindFramebuffer(n.FRAMEBUFFER,We.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,We.__webglColorRenderbuffer[De]);let Fe=i.get(T[De]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,We.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,Fe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,We.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let T=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function qe(C){return Math.min(r.maxSamples,C.samples)}function re(C){let T=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function X(C){let T=o.render.frame;h.get(C)!==T&&(h.set(C,T),C.update())}function J(C,T){let j=C.colorSpace,xe=C.format,we=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||j!==ii&&j!==Wr&&(Ot.getTransfer(j)===rn?(xe!==Ii||we!==br)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),T}function Ce(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=P,this.resetTextureUnits=L,this.setTexture2D=B,this.setTexture2DArray=V,this.setTexture3D=ee,this.setTextureCube=W,this.rebindTextures=pe,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=Le,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=re}function yM(n,e){function t(i,r=Wr){let s,o=Ot.getTransfer(r);if(i===br)return n.UNSIGNED_BYTE;if(i===Zu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ju)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Wm)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Vm)return n.BYTE;if(i===Gm)return n.SHORT;if(i===ya)return n.UNSIGNED_SHORT;if(i===Ku)return n.INT;if(i===Is)return n.UNSIGNED_INT;if(i===ji)return n.FLOAT;if(i===ks)return n.HALF_FLOAT;if(i===Xm)return n.ALPHA;if(i===qm)return n.RGB;if(i===Ii)return n.RGBA;if(i===$m)return n.LUMINANCE;if(i===Ym)return n.LUMINANCE_ALPHA;if(i===go)return n.DEPTH_COMPONENT;if(i===So)return n.DEPTH_STENCIL;if(i===Ju)return n.RED;if(i===Qu)return n.RED_INTEGER;if(i===Km)return n.RG;if(i===ef)return n.RG_INTEGER;if(i===tf)return n.RGBA_INTEGER;if(i===Nc||i===Oc||i===Fc||i===kc)if(o===rn)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Nc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Oc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Fc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===kc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Nc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Oc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Fc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===kc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Xh||i===qh||i===$h||i===Yh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Xh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===qh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===$h)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Yh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Kh||i===Zh||i===jh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Kh||i===Zh)return o===rn?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===jh)return o===rn?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Jh||i===Qh||i===eu||i===tu||i===nu||i===iu||i===ru||i===su||i===ou||i===au||i===cu||i===lu||i===hu||i===uu)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Jh)return o===rn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Qh)return o===rn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===eu)return o===rn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===tu)return o===rn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===nu)return o===rn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===iu)return o===rn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ru)return o===rn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===su)return o===rn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ou)return o===rn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===au)return o===rn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===cu)return o===rn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===lu)return o===rn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===hu)return o===rn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===uu)return o===rn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Bc||i===fu||i===du)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Bc)return o===rn?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===fu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===du)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Zm||i===pu||i===mu||i===gu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Bc)return s.COMPRESSED_RED_RGTC1_EXT;if(i===pu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===mu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===gu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===bo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Pu=class extends In{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Pi=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},MM={type:"move"},va=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(MM)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Pi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},bM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,SM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Lu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new Yn,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Fn({vertexShader:bM,fragmentShader:SM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ft(new Co(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Du=class extends Kr{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,m=null,x=new Lu,g=t.getContextAttributes(),p=null,y=null,w=[],_=[],R=new xt,A=null,E=new In;E.viewport=new Zt;let U=new In;U.viewport=new Zt;let S=[E,U],M=new Pu,O=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let ae=w[G];return ae===void 0&&(ae=new va,w[G]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(G){let ae=w[G];return ae===void 0&&(ae=new va,w[G]=ae),ae.getGripSpace()},this.getHand=function(G){let ae=w[G];return ae===void 0&&(ae=new va,w[G]=ae),ae.getHandSpace()};function P(G){let ae=_.indexOf(G.inputSource);if(ae===-1)return;let ue=w[ae];ue!==void 0&&(ue.update(G.inputSource,G.frame,l||o),ue.dispatchEvent({type:G.type,data:G.inputSource}))}function k(){r.removeEventListener("select",P),r.removeEventListener("selectstart",P),r.removeEventListener("selectend",P),r.removeEventListener("squeeze",P),r.removeEventListener("squeezestart",P),r.removeEventListener("squeezeend",P),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",B);for(let G=0;G<w.length;G++){let ae=_[G];ae!==null&&(_[G]=null,w[G].disconnect(ae))}O=null,L=null,x.reset(),e.setRenderTarget(p),d=null,f=null,u=null,r=null,y=null,Me.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){s=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(G){if(r=G,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",P),r.addEventListener("selectstart",P),r.addEventListener("selectend",P),r.addEventListener("squeeze",P),r.addEventListener("squeezestart",P),r.addEventListener("squeezeend",P),r.addEventListener("end",k),r.addEventListener("inputsourceschange",B),g.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(R),r.renderState.layers===void 0){let ae={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,ae),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Qi(d.framebufferWidth,d.framebufferHeight,{format:Ii,type:br,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let ae=null,ue=null,ve=null;g.depth&&(ve=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=g.stencil?So:go,ue=g.stencil?bo:Is);let Z={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:s};u=new XRWebGLBinding(r,t),f=u.createProjectionLayer(Z),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Qi(f.textureWidth,f.textureHeight,{format:Ii,type:br,depthTexture:new Yc(f.textureWidth,f.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),Me.setContext(r),Me.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function B(G){for(let ae=0;ae<G.removed.length;ae++){let ue=G.removed[ae],ve=_.indexOf(ue);ve>=0&&(_[ve]=null,w[ve].disconnect(ue))}for(let ae=0;ae<G.added.length;ae++){let ue=G.added[ae],ve=_.indexOf(ue);if(ve===-1){for(let le=0;le<w.length;le++)if(le>=_.length){_.push(ue),ve=le;break}else if(_[le]===null){_[le]=ue,ve=le;break}if(ve===-1)break}let Z=w[ve];Z&&Z.connect(ue)}}let V=new K,ee=new K;function W(G,ae,ue){V.setFromMatrixPosition(ae.matrixWorld),ee.setFromMatrixPosition(ue.matrixWorld);let ve=V.distanceTo(ee),Z=ae.projectionMatrix.elements,le=ue.projectionMatrix.elements,pe=Z[14]/(Z[10]-1),ge=Z[14]/(Z[10]+1),Le=(Z[9]+1)/Z[5],Ae=(Z[9]-1)/Z[5],q=(Z[8]-1)/Z[0],st=(le[8]+1)/le[0],qe=pe*q,re=pe*st,X=ve/(-q+st),J=X*-q;if(ae.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(J),G.translateZ(X),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),Z[10]===-1)G.projectionMatrix.copy(ae.projectionMatrix),G.projectionMatrixInverse.copy(ae.projectionMatrixInverse);else{let Ce=pe+X,C=ge+X,T=qe-J,j=re+(ve-J),xe=Le*ge/C*Ce,we=Ae*ge/C*Ce;G.projectionMatrix.makePerspective(T,j,xe,we,Ce,C),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function oe(G,ae){ae===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(ae.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(r===null)return;let ae=G.near,ue=G.far;x.texture!==null&&(x.depthNear>0&&(ae=x.depthNear),x.depthFar>0&&(ue=x.depthFar)),M.near=U.near=E.near=ae,M.far=U.far=E.far=ue,(O!==M.near||L!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),O=M.near,L=M.far),E.layers.mask=G.layers.mask|2,U.layers.mask=G.layers.mask|4,M.layers.mask=E.layers.mask|U.layers.mask;let ve=G.parent,Z=M.cameras;oe(M,ve);for(let le=0;le<Z.length;le++)oe(Z[le],ve);Z.length===2?W(M,E,U):M.projectionMatrix.copy(E.projectionMatrix),N(G,M,ve)};function N(G,ae,ue){ue===null?G.matrix.copy(ae.matrixWorld):(G.matrix.copy(ue.matrixWorld),G.matrix.invert(),G.matrix.multiply(ae.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(ae.projectionMatrix),G.projectionMatrixInverse.copy(ae.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Ao*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(G){c=G,f!==null&&(f.fixedFoveation=G),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=G)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let z=null;function ie(G,ae){if(h=ae.getViewerPose(l||o),m=ae,h!==null){let ue=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let ve=!1;ue.length!==M.cameras.length&&(M.cameras.length=0,ve=!0);for(let le=0;le<ue.length;le++){let pe=ue[le],ge=null;if(d!==null)ge=d.getViewport(pe);else{let Ae=u.getViewSubImage(f,pe);ge=Ae.viewport,le===0&&(e.setRenderTargetTextures(y,Ae.colorTexture,f.ignoreDepthValues?void 0:Ae.depthStencilTexture),e.setRenderTarget(y))}let Le=S[le];Le===void 0&&(Le=new In,Le.layers.enable(le),Le.viewport=new Zt,S[le]=Le),Le.matrix.fromArray(pe.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(pe.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(ge.x,ge.y,ge.width,ge.height),le===0&&(M.matrix.copy(Le.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ve===!0&&M.cameras.push(Le)}let Z=r.enabledFeatures;if(Z&&Z.includes("depth-sensing")){let le=u.getDepthInformation(ue[0]);le&&le.isValid&&le.texture&&x.init(e,le,r.renderState)}}for(let ue=0;ue<w.length;ue++){let ve=_[ue],Z=w[ue];ve!==null&&Z!==void 0&&Z.update(ve,ae,l||o)}z&&z(G,ae),ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ae}),m=null}let Me=new r0;Me.setAnimationLoop(ie),this.setAnimationLoop=function(G){z=G},this.dispose=function(){}}},Ts=new Di,wM=new yt;function TM(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,i0(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,y,w,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),u(g,p)):p.isMeshPhongMaterial?(s(g,p),h(g,p)):p.isMeshStandardMaterial?(s(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,_)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),x(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,y,w):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===$n&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===$n&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=e.get(p),w=y.envMap,_=y.envMapRotation;w&&(g.envMap.value=w,Ts.copy(_),Ts.x*=-1,Ts.y*=-1,Ts.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ts.y*=-1,Ts.z*=-1),g.envMapRotation.value.setFromMatrix4(wM.makeRotationFromEuler(Ts)),g.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,y,w){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=w*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===$n&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let y=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function AM(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,w){let _=w.program;i.uniformBlockBinding(y,_)}function l(y,w){let _=r[y.id];_===void 0&&(m(y),_=h(y),r[y.id]=_,y.addEventListener("dispose",g));let R=w.program;i.updateUBOMapping(y,R);let A=e.render.frame;s[y.id]!==A&&(f(y),s[y.id]=A)}function h(y){let w=u();y.__bindingPointIndex=w;let _=n.createBuffer(),R=y.__size,A=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,R,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,_),_}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let w=r[y.id],_=y.uniforms,R=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let A=0,E=_.length;A<E;A++){let U=Array.isArray(_[A])?_[A]:[_[A]];for(let S=0,M=U.length;S<M;S++){let O=U[S];if(d(O,A,S,R)===!0){let L=O.__offset,P=Array.isArray(O.value)?O.value:[O.value],k=0;for(let B=0;B<P.length;B++){let V=P[B],ee=x(V);typeof V=="number"||typeof V=="boolean"?(O.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,L+k,O.__data)):V.isMatrix3?(O.__data[0]=V.elements[0],O.__data[1]=V.elements[1],O.__data[2]=V.elements[2],O.__data[3]=0,O.__data[4]=V.elements[3],O.__data[5]=V.elements[4],O.__data[6]=V.elements[5],O.__data[7]=0,O.__data[8]=V.elements[6],O.__data[9]=V.elements[7],O.__data[10]=V.elements[8],O.__data[11]=0):(V.toArray(O.__data,k),k+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,O.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(y,w,_,R){let A=y.value,E=w+"_"+_;if(R[E]===void 0)return typeof A=="number"||typeof A=="boolean"?R[E]=A:R[E]=A.clone(),!0;{let U=R[E];if(typeof A=="number"||typeof A=="boolean"){if(U!==A)return R[E]=A,!0}else if(U.equals(A)===!1)return U.copy(A),!0}return!1}function m(y){let w=y.uniforms,_=0,R=16;for(let E=0,U=w.length;E<U;E++){let S=Array.isArray(w[E])?w[E]:[w[E]];for(let M=0,O=S.length;M<O;M++){let L=S[M],P=Array.isArray(L.value)?L.value:[L.value];for(let k=0,B=P.length;k<B;k++){let V=P[k],ee=x(V),W=_%R,oe=W%ee.boundary,N=W+oe;_+=oe,N!==0&&R-N<ee.storage&&(_+=R-N),L.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=_,_+=ee.storage}}}let A=_%R;return A>0&&(_+=R-A),y.__size=_,y.__cache={},this}function x(y){let w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=48,w.storage=48):y.isMatrix4?(w.boundary=64,w.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),w}function g(y){let w=y.target;w.removeEventListener("dispose",g);let _=o.indexOf(w.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(r[w.id]),delete r[w.id],delete s[w.id]}function p(){for(let y in r)n.deleteBuffer(r[y]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}var Kc=class{constructor(e={}){let{canvas:t=Ix(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,y=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=xn,this.toneMapping=Yr,this.toneMappingExposure=1;let _=this,R=!1,A=0,E=0,U=null,S=-1,M=null,O=new Zt,L=new Zt,P=null,k=new gt(0),B=0,V=t.width,ee=t.height,W=1,oe=null,N=null,z=new Zt(0,0,V,ee),ie=new Zt(0,0,V,ee),Me=!1,G=new ba,ae=!1,ue=!1,ve=new yt,Z=new yt,le=new K,pe=new Zt,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Le=!1;function Ae(){return U===null?W:1}let q=i;function st(v,I){return t.getContext(v,I)}try{let v={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${qu}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),q===null){let I="webgl2";if(q=st(I,v),q===null)throw st(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let qe,re,X,J,Ce,C,T,j,xe,we,me,We,Ue,De,Fe,Ne,Ye,it,ot,Xe,ft,ct,Wt,Q;function He(){qe=new Vy(q),qe.init(),ct=new yM(q,qe),re=new Oy(q,qe,e,ct),X=new xM(q,qe),re.reverseDepthBuffer&&f&&X.buffers.depth.setReversed(!0),J=new Xy(q),Ce=new rM,C=new _M(q,qe,X,Ce,re,ct,J),T=new ky(_),j=new Hy(_),xe=new Jx(q),Wt=new Uy(q,xe),we=new Gy(q,xe,J,Wt),me=new $y(q,we,xe,J),ot=new qy(q,re,C),Ne=new Fy(Ce),We=new iM(_,T,j,qe,re,Wt,Ne),Ue=new TM(_,Ce),De=new oM,Fe=new fM(qe),it=new Dy(_,T,j,X,me,d,c),Ye=new mM(_,me,re),Q=new AM(q,J,re,X),Xe=new Ny(q,qe,J),ft=new Wy(q,qe,J),J.programs=We.programs,_.capabilities=re,_.extensions=qe,_.properties=Ce,_.renderLists=De,_.shadowMap=Ye,_.state=X,_.info=J}He();let D=new Du(_,q);this.xr=D,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let v=qe.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=qe.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(v){v!==void 0&&(W=v,this.setSize(V,ee,!1))},this.getSize=function(v){return v.set(V,ee)},this.setSize=function(v,I,$=!0){if(D.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=v,ee=I,t.width=Math.floor(v*W),t.height=Math.floor(I*W),$===!0&&(t.style.width=v+"px",t.style.height=I+"px"),this.setViewport(0,0,v,I)},this.getDrawingBufferSize=function(v){return v.set(V*W,ee*W).floor()},this.setDrawingBufferSize=function(v,I,$){V=v,ee=I,W=$,t.width=Math.floor(v*$),t.height=Math.floor(I*$),this.setViewport(0,0,v,I)},this.getCurrentViewport=function(v){return v.copy(O)},this.getViewport=function(v){return v.copy(z)},this.setViewport=function(v,I,$,Y){v.isVector4?z.set(v.x,v.y,v.z,v.w):z.set(v,I,$,Y),X.viewport(O.copy(z).multiplyScalar(W).round())},this.getScissor=function(v){return v.copy(ie)},this.setScissor=function(v,I,$,Y){v.isVector4?ie.set(v.x,v.y,v.z,v.w):ie.set(v,I,$,Y),X.scissor(L.copy(ie).multiplyScalar(W).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(v){X.setScissorTest(Me=v)},this.setOpaqueSort=function(v){oe=v},this.setTransparentSort=function(v){N=v},this.getClearColor=function(v){return v.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor.apply(it,arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha.apply(it,arguments)},this.clear=function(v=!0,I=!0,$=!0){let Y=0;if(v){let F=!1;if(U!==null){let ne=U.texture.format;F=ne===tf||ne===ef||ne===Qu}if(F){let ne=U.texture.type,he=ne===br||ne===Is||ne===ya||ne===bo||ne===Zu||ne===ju,Re=it.getClearColor(),Be=it.getClearAlpha(),Ze=Re.r,ye=Re.g,Ve=Re.b;he?(m[0]=Ze,m[1]=ye,m[2]=Ve,m[3]=Be,q.clearBufferuiv(q.COLOR,0,m)):(x[0]=Ze,x[1]=ye,x[2]=Ve,x[3]=Be,q.clearBufferiv(q.COLOR,0,x))}else Y|=q.COLOR_BUFFER_BIT}I&&(Y|=q.DEPTH_BUFFER_BIT),$&&(Y|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),De.dispose(),Fe.dispose(),Ce.dispose(),T.dispose(),j.dispose(),me.dispose(),Wt.dispose(),Q.dispose(),We.dispose(),D.dispose(),D.removeEventListener("sessionstart",_t),D.removeEventListener("sessionend",zn),Hn.stop()};function ce(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Te(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let v=J.autoReset,I=Ye.enabled,$=Ye.autoUpdate,Y=Ye.needsUpdate,F=Ye.type;He(),J.autoReset=v,Ye.enabled=I,Ye.autoUpdate=$,Ye.needsUpdate=Y,Ye.type=F}function Ie(v){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function ke(v){let I=v.target;I.removeEventListener("dispose",ke),pt(I)}function pt(v){Et(v),Ce.remove(v)}function Et(v){let I=Ce.get(v).programs;I!==void 0&&(I.forEach(function($){We.releaseProgram($)}),v.isShaderMaterial&&We.releaseShaderCache(v))}this.renderBufferDirect=function(v,I,$,Y,F,ne){I===null&&(I=ge);let he=F.isMesh&&F.matrixWorld.determinant()<0,Re=de(v,I,$,Y,F);X.setMaterial(Y,he);let Be=$.index,Ze=1;if(Y.wireframe===!0){if(Be=we.getWireframeAttribute($),Be===void 0)return;Ze=2}let ye=$.drawRange,Ve=$.attributes.position,ht=ye.start*Ze,dt=(ye.start+ye.count)*Ze;ne!==null&&(ht=Math.max(ht,ne.start*Ze),dt=Math.min(dt,(ne.start+ne.count)*Ze)),Be!==null?(ht=Math.max(ht,0),dt=Math.min(dt,Be.count)):Ve!=null&&(ht=Math.max(ht,0),dt=Math.min(dt,Ve.count));let Tt=dt-ht;if(Tt<0||Tt===1/0)return;Wt.setup(F,Y,Re,$,Be);let un,Mt=Xe;if(Be!==null&&(un=xe.get(Be),Mt=ft,Mt.setIndex(un)),F.isMesh)Y.wireframe===!0?(X.setLineWidth(Y.wireframeLinewidth*Ae()),Mt.setMode(q.LINES)):Mt.setMode(q.TRIANGLES);else if(F.isLine){let Je=Y.linewidth;Je===void 0&&(Je=1),X.setLineWidth(Je*Ae()),F.isLineSegments?Mt.setMode(q.LINES):F.isLineLoop?Mt.setMode(q.LINE_LOOP):Mt.setMode(q.LINE_STRIP)}else F.isPoints?Mt.setMode(q.POINTS):F.isSprite&&Mt.setMode(q.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Mt.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(qe.get("WEBGL_multi_draw"))Mt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Je=F._multiDrawStarts,Pe=F._multiDrawCounts,ze=F._multiDrawCount,tt=Be?xe.get(Be).bytesPerElement:1,Lt=Ce.get(Y).currentProgram.getUniforms();for(let It=0;It<ze;It++)Lt.setValue(q,"_gl_DrawID",It),Mt.render(Je[It]/tt,Pe[It])}else if(F.isInstancedMesh)Mt.renderInstances(ht,Tt,F.count);else if($.isInstancedBufferGeometry){let Je=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Pe=Math.min($.instanceCount,Je);Mt.renderInstances(ht,Tt,Pe)}else Mt.render(ht,Tt)};function vt(v,I,$){v.transparent===!0&&v.side===hi&&v.forceSinglePass===!1?(v.side=$n,v.needsUpdate=!0,Pn(v,I,$),v.side=nr,v.needsUpdate=!0,Pn(v,I,$),v.side=hi):Pn(v,I,$)}this.compile=function(v,I,$=null){$===null&&($=v),p=Fe.get($),p.init(I),w.push(p),$.traverseVisible(function(F){F.isLight&&F.layers.test(I.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),v!==$&&v.traverseVisible(function(F){F.isLight&&F.layers.test(I.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();let Y=new Set;return v.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let ne=F.material;if(ne)if(Array.isArray(ne))for(let he=0;he<ne.length;he++){let Re=ne[he];vt(Re,$,F),Y.add(Re)}else vt(ne,$,F),Y.add(ne)}),w.pop(),p=null,Y},this.compileAsync=function(v,I,$=null){let Y=this.compile(v,I,$);return new Promise(F=>{function ne(){if(Y.forEach(function(he){Ce.get(he).currentProgram.isReady()&&Y.delete(he)}),Y.size===0){F(v);return}setTimeout(ne,10)}qe.get("KHR_parallel_shader_compile")!==null?ne():setTimeout(ne,10)})};let tn=null;function je(v){tn&&tn(v)}function _t(){Hn.stop()}function zn(){Hn.start()}let Hn=new r0;Hn.setAnimationLoop(je),typeof self<"u"&&Hn.setContext(self),this.setAnimationLoop=function(v){tn=v,D.setAnimationLoop(v),v===null?Hn.stop():Hn.start()},D.addEventListener("sessionstart",_t),D.addEventListener("sessionend",zn),this.render=function(v,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),D.enabled===!0&&D.isPresenting===!0&&(D.cameraAutoUpdate===!0&&D.updateCamera(I),I=D.getCamera()),v.isScene===!0&&v.onBeforeRender(_,v,I,U),p=Fe.get(v,w.length),p.init(I),w.push(p),Z.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),G.setFromProjectionMatrix(Z),ue=this.localClippingEnabled,ae=Ne.init(this.clippingPlanes,ue),g=De.get(v,y.length),g.init(),y.push(g),D.enabled===!0&&D.isPresenting===!0){let ne=_.xr.getDepthSensingMesh();ne!==null&&mt(ne,I,-1/0,_.sortObjects)}mt(v,I,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(oe,N),Le=D.enabled===!1||D.isPresenting===!1||D.hasDepthSensing()===!1,Le&&it.addToRenderList(g,v),this.info.render.frame++,ae===!0&&Ne.beginShadows();let $=p.state.shadowsArray;Ye.render($,v,I),ae===!0&&Ne.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=g.opaque,F=g.transmissive;if(p.setupLights(),I.isArrayCamera){let ne=I.cameras;if(F.length>0)for(let he=0,Re=ne.length;he<Re;he++){let Be=ne[he];Tn(Y,F,v,Be)}Le&&it.render(v);for(let he=0,Re=ne.length;he<Re;he++){let Be=ne[he];Kn(g,v,Be,Be.viewport)}}else F.length>0&&Tn(Y,F,v,I),Le&&it.render(v),Kn(g,v,I);U!==null&&(C.updateMultisampleRenderTarget(U),C.updateRenderTargetMipmap(U)),v.isScene===!0&&v.onAfterRender(_,v,I),Wt.resetDefaultState(),S=-1,M=null,w.pop(),w.length>0?(p=w[w.length-1],ae===!0&&Ne.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function mt(v,I,$,Y){if(v.visible===!1)return;if(v.layers.test(I.layers)){if(v.isGroup)$=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(I);else if(v.isLight)p.pushLight(v),v.castShadow&&p.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||G.intersectsSprite(v)){Y&&pe.setFromMatrixPosition(v.matrixWorld).applyMatrix4(Z);let he=me.update(v),Re=v.material;Re.visible&&g.push(v,he,Re,$,pe.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||G.intersectsObject(v))){let he=me.update(v),Re=v.material;if(Y&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),pe.copy(v.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),pe.copy(he.boundingSphere.center)),pe.applyMatrix4(v.matrixWorld).applyMatrix4(Z)),Array.isArray(Re)){let Be=he.groups;for(let Ze=0,ye=Be.length;Ze<ye;Ze++){let Ve=Be[Ze],ht=Re[Ve.materialIndex];ht&&ht.visible&&g.push(v,he,ht,$,pe.z,Ve)}}else Re.visible&&g.push(v,he,Re,$,pe.z,null)}}let ne=v.children;for(let he=0,Re=ne.length;he<Re;he++)mt(ne[he],I,$,Y)}function Kn(v,I,$,Y){let F=v.opaque,ne=v.transmissive,he=v.transparent;p.setupLightsView($),ae===!0&&Ne.setGlobalState(_.clippingPlanes,$),Y&&X.viewport(O.copy(Y)),F.length>0&&Xt(F,I,$),ne.length>0&&Xt(ne,I,$),he.length>0&&Xt(he,I,$),X.buffers.depth.setTest(!0),X.buffers.depth.setMask(!0),X.buffers.color.setMask(!0),X.setPolygonOffset(!1)}function Tn(v,I,$,Y){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new Qi(1,1,{generateMipmaps:!0,type:qe.has("EXT_color_buffer_half_float")||qe.has("EXT_color_buffer_float")?ks:br,minFilter:tr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ot.workingColorSpace}));let ne=p.state.transmissionRenderTarget[Y.id],he=Y.viewport||O;ne.setSize(he.z,he.w);let Re=_.getRenderTarget();_.setRenderTarget(ne),_.getClearColor(k),B=_.getClearAlpha(),B<1&&_.setClearColor(16777215,.5),_.clear(),Le&&it.render($);let Be=_.toneMapping;_.toneMapping=Yr;let Ze=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),ae===!0&&Ne.setGlobalState(_.clippingPlanes,Y),Xt(v,$,Y),C.updateMultisampleRenderTarget(ne),C.updateRenderTargetMipmap(ne),qe.has("WEBGL_multisampled_render_to_texture")===!1){let ye=!1;for(let Ve=0,ht=I.length;Ve<ht;Ve++){let dt=I[Ve],Tt=dt.object,un=dt.geometry,Mt=dt.material,Je=dt.group;if(Mt.side===hi&&Tt.layers.test(Y.layers)){let Pe=Mt.side;Mt.side=$n,Mt.needsUpdate=!0,_n(Tt,$,Y,un,Mt,Je),Mt.side=Pe,Mt.needsUpdate=!0,ye=!0}}ye===!0&&(C.updateMultisampleRenderTarget(ne),C.updateRenderTargetMipmap(ne))}_.setRenderTarget(Re),_.setClearColor(k,B),Ze!==void 0&&(Y.viewport=Ze),_.toneMapping=Be}function Xt(v,I,$){let Y=I.isScene===!0?I.overrideMaterial:null;for(let F=0,ne=v.length;F<ne;F++){let he=v[F],Re=he.object,Be=he.geometry,Ze=Y===null?he.material:Y,ye=he.group;Re.layers.test($.layers)&&_n(Re,I,$,Be,Ze,ye)}}function _n(v,I,$,Y,F,ne){v.onBeforeRender(_,I,$,Y,F,ne),v.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),F.onBeforeRender(_,I,$,Y,v,ne),F.transparent===!0&&F.side===hi&&F.forceSinglePass===!1?(F.side=$n,F.needsUpdate=!0,_.renderBufferDirect($,I,Y,F,v,ne),F.side=nr,F.needsUpdate=!0,_.renderBufferDirect($,I,Y,F,v,ne),F.side=hi):_.renderBufferDirect($,I,Y,F,v,ne),v.onAfterRender(_,I,$,Y,F,ne)}function Pn(v,I,$){I.isScene!==!0&&(I=ge);let Y=Ce.get(v),F=p.state.lights,ne=p.state.shadowsArray,he=F.state.version,Re=We.getParameters(v,F.state,ne,I,$),Be=We.getProgramCacheKey(Re),Ze=Y.programs;Y.environment=v.isMeshStandardMaterial?I.environment:null,Y.fog=I.fog,Y.envMap=(v.isMeshStandardMaterial?j:T).get(v.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&v.envMap===null?I.environmentRotation:v.envMapRotation,Ze===void 0&&(v.addEventListener("dispose",ke),Ze=new Map,Y.programs=Ze);let ye=Ze.get(Be);if(ye!==void 0){if(Y.currentProgram===ye&&Y.lightsStateVersion===he)return se(v,Re),ye}else Re.uniforms=We.getUniforms(v),v.onBeforeCompile(Re,_),ye=We.acquireProgram(Re,Be),Ze.set(Be,ye),Y.uniforms=Re.uniforms;let Ve=Y.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Ve.clippingPlanes=Ne.uniform),se(v,Re),Y.needsLights=_e(v),Y.lightsStateVersion=he,Y.needsLights&&(Ve.ambientLightColor.value=F.state.ambient,Ve.lightProbe.value=F.state.probe,Ve.directionalLights.value=F.state.directional,Ve.directionalLightShadows.value=F.state.directionalShadow,Ve.spotLights.value=F.state.spot,Ve.spotLightShadows.value=F.state.spotShadow,Ve.rectAreaLights.value=F.state.rectArea,Ve.ltc_1.value=F.state.rectAreaLTC1,Ve.ltc_2.value=F.state.rectAreaLTC2,Ve.pointLights.value=F.state.point,Ve.pointLightShadows.value=F.state.pointShadow,Ve.hemisphereLights.value=F.state.hemi,Ve.directionalShadowMap.value=F.state.directionalShadowMap,Ve.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ve.spotShadowMap.value=F.state.spotShadowMap,Ve.spotLightMatrix.value=F.state.spotLightMatrix,Ve.spotLightMap.value=F.state.spotLightMap,Ve.pointShadowMap.value=F.state.pointShadowMap,Ve.pointShadowMatrix.value=F.state.pointShadowMatrix),Y.currentProgram=ye,Y.uniformsList=null,ye}function H(v){if(v.uniformsList===null){let I=v.currentProgram.getUniforms();v.uniformsList=vo.seqWithValue(I.seq,v.uniforms)}return v.uniformsList}function se(v,I){let $=Ce.get(v);$.outputColorSpace=I.outputColorSpace,$.batching=I.batching,$.batchingColor=I.batchingColor,$.instancing=I.instancing,$.instancingColor=I.instancingColor,$.instancingMorph=I.instancingMorph,$.skinning=I.skinning,$.morphTargets=I.morphTargets,$.morphNormals=I.morphNormals,$.morphColors=I.morphColors,$.morphTargetsCount=I.morphTargetsCount,$.numClippingPlanes=I.numClippingPlanes,$.numIntersection=I.numClipIntersection,$.vertexAlphas=I.vertexAlphas,$.vertexTangents=I.vertexTangents,$.toneMapping=I.toneMapping}function de(v,I,$,Y,F){I.isScene!==!0&&(I=ge),C.resetTextureUnits();let ne=I.fog,he=Y.isMeshStandardMaterial?I.environment:null,Re=U===null?_.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:ii,Be=(Y.isMeshStandardMaterial?j:T).get(Y.envMap||he),Ze=Y.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ye=!!$.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ve=!!$.morphAttributes.position,ht=!!$.morphAttributes.normal,dt=!!$.morphAttributes.color,Tt=Yr;Y.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Tt=_.toneMapping);let un=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Mt=un!==void 0?un.length:0,Je=Ce.get(Y),Pe=p.state.lights;if(ae===!0&&(ue===!0||v!==M)){let An=v===M&&Y.id===S;Ne.setState(Y,v,An)}let ze=!1;Y.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==Pe.state.version||Je.outputColorSpace!==Re||F.isBatchedMesh&&Je.batching===!1||!F.isBatchedMesh&&Je.batching===!0||F.isBatchedMesh&&Je.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Je.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Je.instancing===!1||!F.isInstancedMesh&&Je.instancing===!0||F.isSkinnedMesh&&Je.skinning===!1||!F.isSkinnedMesh&&Je.skinning===!0||F.isInstancedMesh&&Je.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Je.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Je.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Je.instancingMorph===!1&&F.morphTexture!==null||Je.envMap!==Be||Y.fog===!0&&Je.fog!==ne||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==Ne.numPlanes||Je.numIntersection!==Ne.numIntersection)||Je.vertexAlphas!==Ze||Je.vertexTangents!==ye||Je.morphTargets!==Ve||Je.morphNormals!==ht||Je.morphColors!==dt||Je.toneMapping!==Tt||Je.morphTargetsCount!==Mt)&&(ze=!0):(ze=!0,Je.__version=Y.version);let tt=Je.currentProgram;ze===!0&&(tt=Pn(Y,I,F));let Lt=!1,It=!1,Qt=!1,bt=tt.getUniforms(),gn=Je.uniforms;if(X.useProgram(tt.program)&&(Lt=!0,It=!0,Qt=!0),Y.id!==S&&(S=Y.id,It=!0),Lt||M!==v){X.buffers.depth.getReversed()?(ve.copy(v.projectionMatrix),Lx(ve),Dx(ve),bt.setValue(q,"projectionMatrix",ve)):bt.setValue(q,"projectionMatrix",v.projectionMatrix),bt.setValue(q,"viewMatrix",v.matrixWorldInverse);let ri=bt.map.cameraPosition;ri!==void 0&&ri.setValue(q,le.setFromMatrixPosition(v.matrixWorld)),re.logarithmicDepthBuffer&&bt.setValue(q,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&bt.setValue(q,"isOrthographic",v.isOrthographicCamera===!0),M!==v&&(M=v,It=!0,Qt=!0)}if(F.isSkinnedMesh){bt.setOptional(q,F,"bindMatrix"),bt.setOptional(q,F,"bindMatrixInverse");let An=F.skeleton;An&&(An.boneTexture===null&&An.computeBoneTexture(),bt.setValue(q,"boneTexture",An.boneTexture,C))}F.isBatchedMesh&&(bt.setOptional(q,F,"batchingTexture"),bt.setValue(q,"batchingTexture",F._matricesTexture,C),bt.setOptional(q,F,"batchingIdTexture"),bt.setValue(q,"batchingIdTexture",F._indirectTexture,C),bt.setOptional(q,F,"batchingColorTexture"),F._colorsTexture!==null&&bt.setValue(q,"batchingColorTexture",F._colorsTexture,C));let Mi=$.morphAttributes;if((Mi.position!==void 0||Mi.normal!==void 0||Mi.color!==void 0)&&ot.update(F,$,tt),(It||Je.receiveShadow!==F.receiveShadow)&&(Je.receiveShadow=F.receiveShadow,bt.setValue(q,"receiveShadow",F.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(gn.envMap.value=Be,gn.flipEnvMap.value=Be.isCubeTexture&&Be.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&I.environment!==null&&(gn.envMapIntensity.value=I.environmentIntensity),It&&(bt.setValue(q,"toneMappingExposure",_.toneMappingExposure),Je.needsLights&&Ee(gn,Qt),ne&&Y.fog===!0&&Ue.refreshFogUniforms(gn,ne),Ue.refreshMaterialUniforms(gn,Y,W,ee,p.state.transmissionRenderTarget[v.id]),vo.upload(q,H(Je),gn,C)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(vo.upload(q,H(Je),gn,C),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&bt.setValue(q,"center",F.center),bt.setValue(q,"modelViewMatrix",F.modelViewMatrix),bt.setValue(q,"normalMatrix",F.normalMatrix),bt.setValue(q,"modelMatrix",F.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let An=Y.uniformsGroups;for(let ri=0,Vn=An.length;ri<Vn;ri++){let Dt=An[ri];Q.update(Dt,tt),Q.bind(Dt,tt)}}return tt}function Ee(v,I){v.ambientLightColor.needsUpdate=I,v.lightProbe.needsUpdate=I,v.directionalLights.needsUpdate=I,v.directionalLightShadows.needsUpdate=I,v.pointLights.needsUpdate=I,v.pointLightShadows.needsUpdate=I,v.spotLights.needsUpdate=I,v.spotLightShadows.needsUpdate=I,v.rectAreaLights.needsUpdate=I,v.hemisphereLights.needsUpdate=I}function _e(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(v,I,$){Ce.get(v.texture).__webglTexture=I,Ce.get(v.depthTexture).__webglTexture=$;let Y=Ce.get(v);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=$===void 0,Y.__autoAllocateDepthBuffer||qe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(v,I){let $=Ce.get(v);$.__webglFramebuffer=I,$.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(v,I=0,$=0){U=v,A=I,E=$;let Y=!0,F=null,ne=!1,he=!1;if(v){let Be=Ce.get(v);if(Be.__useDefaultFramebuffer!==void 0)X.bindFramebuffer(q.FRAMEBUFFER,null),Y=!1;else if(Be.__webglFramebuffer===void 0)C.setupRenderTarget(v);else if(Be.__hasExternalTextures)C.rebindTextures(v,Ce.get(v.texture).__webglTexture,Ce.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Ve=v.depthTexture;if(Be.__boundDepthTexture!==Ve){if(Ve!==null&&Ce.has(Ve)&&(v.width!==Ve.image.width||v.height!==Ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(v)}}let Ze=v.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(he=!0);let ye=Ce.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(ye[I])?F=ye[I][$]:F=ye[I],ne=!0):v.samples>0&&C.useMultisampledRTT(v)===!1?F=Ce.get(v).__webglMultisampledFramebuffer:Array.isArray(ye)?F=ye[$]:F=ye,O.copy(v.viewport),L.copy(v.scissor),P=v.scissorTest}else O.copy(z).multiplyScalar(W).floor(),L.copy(ie).multiplyScalar(W).floor(),P=Me;if(X.bindFramebuffer(q.FRAMEBUFFER,F)&&Y&&X.drawBuffers(v,F),X.viewport(O),X.scissor(L),X.setScissorTest(P),ne){let Be=Ce.get(v.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+I,Be.__webglTexture,$)}else if(he){let Be=Ce.get(v.texture),Ze=I||0;q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,Be.__webglTexture,$||0,Ze)}S=-1},this.readRenderTargetPixels=function(v,I,$,Y,F,ne,he){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Ce.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&he!==void 0&&(Re=Re[he]),Re){X.bindFramebuffer(q.FRAMEBUFFER,Re);try{let Be=v.texture,Ze=Be.format,ye=Be.type;if(!re.textureFormatReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!re.textureTypeReadable(ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=v.width-Y&&$>=0&&$<=v.height-F&&q.readPixels(I,$,Y,F,ct.convert(Ze),ct.convert(ye),ne)}finally{let Be=U!==null?Ce.get(U).__webglFramebuffer:null;X.bindFramebuffer(q.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(v,I,$,Y,F,ne,he){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Ce.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&he!==void 0&&(Re=Re[he]),Re){let Be=v.texture,Ze=Be.format,ye=Be.type;if(!re.textureFormatReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!re.textureTypeReadable(ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(I>=0&&I<=v.width-Y&&$>=0&&$<=v.height-F){X.bindFramebuffer(q.FRAMEBUFFER,Re);let Ve=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Ve),q.bufferData(q.PIXEL_PACK_BUFFER,ne.byteLength,q.STREAM_READ),q.readPixels(I,$,Y,F,ct.convert(Ze),ct.convert(ye),0);let ht=U!==null?Ce.get(U).__webglFramebuffer:null;X.bindFramebuffer(q.FRAMEBUFFER,ht);let dt=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await Px(q,dt,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Ve),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,ne),q.deleteBuffer(Ve),q.deleteSync(dt),ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(v,I=null,$=0){v.isTexture!==!0&&(da("WebGLRenderer: copyFramebufferToTexture function signature has changed."),I=arguments[0]||null,v=arguments[1]);let Y=Math.pow(2,-$),F=Math.floor(v.image.width*Y),ne=Math.floor(v.image.height*Y),he=I!==null?I.x:0,Re=I!==null?I.y:0;C.setTexture2D(v,0),q.copyTexSubImage2D(q.TEXTURE_2D,$,0,0,he,Re,F,ne),X.unbindTexture()},this.copyTextureToTexture=function(v,I,$=null,Y=null,F=0){v.isTexture!==!0&&(da("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,v=arguments[1],I=arguments[2],F=arguments[3]||0,$=null);let ne,he,Re,Be,Ze,ye,Ve,ht,dt,Tt=v.isCompressedTexture?v.mipmaps[F]:v.image;$!==null?(ne=$.max.x-$.min.x,he=$.max.y-$.min.y,Re=$.isBox3?$.max.z-$.min.z:1,Be=$.min.x,Ze=$.min.y,ye=$.isBox3?$.min.z:0):(ne=Tt.width,he=Tt.height,Re=Tt.depth||1,Be=0,Ze=0,ye=0),Y!==null?(Ve=Y.x,ht=Y.y,dt=Y.z):(Ve=0,ht=0,dt=0);let un=ct.convert(I.format),Mt=ct.convert(I.type),Je;I.isData3DTexture?(C.setTexture3D(I,0),Je=q.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(C.setTexture2DArray(I,0),Je=q.TEXTURE_2D_ARRAY):(C.setTexture2D(I,0),Je=q.TEXTURE_2D),q.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,I.flipY),q.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),q.pixelStorei(q.UNPACK_ALIGNMENT,I.unpackAlignment);let Pe=q.getParameter(q.UNPACK_ROW_LENGTH),ze=q.getParameter(q.UNPACK_IMAGE_HEIGHT),tt=q.getParameter(q.UNPACK_SKIP_PIXELS),Lt=q.getParameter(q.UNPACK_SKIP_ROWS),It=q.getParameter(q.UNPACK_SKIP_IMAGES);q.pixelStorei(q.UNPACK_ROW_LENGTH,Tt.width),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Tt.height),q.pixelStorei(q.UNPACK_SKIP_PIXELS,Be),q.pixelStorei(q.UNPACK_SKIP_ROWS,Ze),q.pixelStorei(q.UNPACK_SKIP_IMAGES,ye);let Qt=v.isDataArrayTexture||v.isData3DTexture,bt=I.isDataArrayTexture||I.isData3DTexture;if(v.isRenderTargetTexture||v.isDepthTexture){let gn=Ce.get(v),Mi=Ce.get(I),An=Ce.get(gn.__renderTarget),ri=Ce.get(Mi.__renderTarget);X.bindFramebuffer(q.READ_FRAMEBUFFER,An.__webglFramebuffer),X.bindFramebuffer(q.DRAW_FRAMEBUFFER,ri.__webglFramebuffer);for(let Vn=0;Vn<Re;Vn++)Qt&&q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ce.get(v).__webglTexture,F,ye+Vn),v.isDepthTexture?(bt&&q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ce.get(I).__webglTexture,F,dt+Vn),q.blitFramebuffer(Be,Ze,ne,he,Ve,ht,ne,he,q.DEPTH_BUFFER_BIT,q.NEAREST)):bt?q.copyTexSubImage3D(Je,F,Ve,ht,dt+Vn,Be,Ze,ne,he):q.copyTexSubImage2D(Je,F,Ve,ht,dt+Vn,Be,Ze,ne,he);X.bindFramebuffer(q.READ_FRAMEBUFFER,null),X.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else bt?v.isDataTexture||v.isData3DTexture?q.texSubImage3D(Je,F,Ve,ht,dt,ne,he,Re,un,Mt,Tt.data):I.isCompressedArrayTexture?q.compressedTexSubImage3D(Je,F,Ve,ht,dt,ne,he,Re,un,Tt.data):q.texSubImage3D(Je,F,Ve,ht,dt,ne,he,Re,un,Mt,Tt):v.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,F,Ve,ht,ne,he,un,Mt,Tt.data):v.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,F,Ve,ht,Tt.width,Tt.height,un,Tt.data):q.texSubImage2D(q.TEXTURE_2D,F,Ve,ht,ne,he,un,Mt,Tt);q.pixelStorei(q.UNPACK_ROW_LENGTH,Pe),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,ze),q.pixelStorei(q.UNPACK_SKIP_PIXELS,tt),q.pixelStorei(q.UNPACK_SKIP_ROWS,Lt),q.pixelStorei(q.UNPACK_SKIP_IMAGES,It),F===0&&I.generateMipmaps&&q.generateMipmap(Je),X.unbindTexture()},this.copyTextureToTexture3D=function(v,I,$=null,Y=null,F=0){return v.isTexture!==!0&&(da("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,Y=arguments[1]||null,v=arguments[2],I=arguments[3],F=arguments[4]||0),da('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(v,I,$,Y,F)},this.initRenderTarget=function(v){Ce.get(v).__webglFramebuffer===void 0&&C.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?C.setTextureCube(v,0):v.isData3DTexture?C.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?C.setTexture2DArray(v,0):C.setTexture2D(v,0),X.unbindTexture()},this.resetState=function(){A=0,E=0,U=null,X.reset(),Wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ot._getUnpackColorSpace()}};var jr=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Di,this.environmentIntensity=1,this.environmentRotation=new Di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Po=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=xu,this.updateRanges=[],this.version=0,this.uuid=Ji()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ji()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ji()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},oi=new K,Ls=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)oi.fromBufferAttribute(this,t),oi.applyMatrix4(e),this.setXYZ(t,oi.x,oi.y,oi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)oi.fromBufferAttribute(this,t),oi.applyNormalMatrix(e),this.setXYZ(t,oi.x,oi.y,oi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)oi.fromBufferAttribute(this,t),oi.transformDirection(e),this.setXYZ(t,oi.x,oi.y,oi.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Zi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=en(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=en(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=en(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=en(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=en(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Zi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Zi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Zi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Zi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=en(t,this.array),i=en(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=en(t,this.array),i=en(i,this.array),r=en(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=en(t,this.array),i=en(i,this.array),r=en(r,this.array),s=en(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Jt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Sa=class extends fi{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new gt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ao,oa=new K,co=new K,lo=new K,ho=new xt,aa=new xt,l0=new yt,Tc=new K,ca=new K,Ac=new K,_m=new xt,Rh=new xt,ym=new xt,Zc=class extends mn{constructor(e=new Sa){if(super(),this.isSprite=!0,this.type="Sprite",ao===void 0){ao=new wn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Po(t,5);ao.setIndex([0,1,2,0,2,3]),ao.setAttribute("position",new Ls(i,3,0,!1)),ao.setAttribute("uv",new Ls(i,2,3,!1))}this.geometry=ao,this.material=e,this.center=new xt(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),co.setFromMatrixScale(this.matrixWorld),l0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),lo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&co.multiplyScalar(-lo.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let o=this.center;Ec(Tc.set(-.5,-.5,0),lo,o,co,r,s),Ec(ca.set(.5,-.5,0),lo,o,co,r,s),Ec(Ac.set(.5,.5,0),lo,o,co,r,s),_m.set(0,0),Rh.set(1,0),ym.set(1,1);let a=e.ray.intersectTriangle(Tc,ca,Ac,!1,oa);if(a===null&&(Ec(ca.set(-.5,.5,0),lo,o,co,r,s),Rh.set(0,1),a=e.ray.intersectTriangle(Tc,Ac,ca,!1,oa),a===null))return;let c=e.ray.origin.distanceTo(oa);c<e.near||c>e.far||t.push({distance:c,point:oa.clone(),uv:Xr.getInterpolation(oa,Tc,ca,Ac,_m,Rh,ym,new xt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Ec(n,e,t,i,r,s){ho.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(aa.x=s*ho.x-r*ho.y,aa.y=r*ho.x+s*ho.y):aa.copy(ho),n.copy(e),n.x+=aa.x,n.y+=aa.y,n.applyMatrix4(l0)}var Mm=new K,bm=new Zt,Sm=new Zt,EM=new K,wm=new yt,Rc=new K,Ch=new _i,Tm=new yt,Ih=new Eo,jc=class extends Ft{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=bp,this.bindMatrix=new yt,this.bindMatrixInverse=new yt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Li),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Rc),this.boundingBox.expandByPoint(Rc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new _i),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Rc),this.boundingSphere.expandByPoint(Rc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ch.copy(this.boundingSphere),Ch.applyMatrix4(r),e.ray.intersectsSphere(Ch)!==!1&&(Tm.copy(r).invert(),Ih.copy(e.ray).applyMatrix4(Tm),!(this.boundingBox!==null&&Ih.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ih)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Zt,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===bp?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===nx?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;bm.fromBufferAttribute(r.attributes.skinIndex,e),Sm.fromBufferAttribute(r.attributes.skinWeight,e),Mm.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=Sm.getComponent(s);if(o!==0){let a=bm.getComponent(s);wm.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(EM.copy(Mm).applyMatrix4(wm),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},wa=class extends mn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Lo=class extends Yn{constructor(e=null,t=1,i=1,r,s,o,a,c,l=ni,h=ni,u,f){super(null,o,a,c,l,h,r,s,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Am=new yt,RM=new yt,Jc=class n{constructor(e=[],t=[]){this.uuid=Ji(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new yt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new yt;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:RM;Am.multiplyMatrices(a,t[s]),Am.toArray(i,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Lo(t,e,e,Ii,ji);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){let s=e.bones[i],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new wa),this.bones.push(o),this.boneInverses.push(new yt().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=i[r];e.boneInverses.push(a.toArray())}return e}},Ds=class extends Jt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},uo=new yt,Em=new yt,Cc=[],Rm=new Li,CM=new yt,la=new Ft,ha=new _i,Qc=class extends Ft{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ds(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,CM)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Li),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,uo),Rm.copy(e.boundingBox).applyMatrix4(uo),this.boundingBox.union(Rm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _i),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,uo),ha.copy(e.boundingSphere).applyMatrix4(uo),this.boundingSphere.union(ha)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(la.geometry=this.geometry,la.material=this.material,la.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ha.copy(this.boundingSphere),ha.applyMatrix4(i),e.ray.intersectsSphere(ha)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,uo),Em.multiplyMatrices(i,uo),la.matrixWorld=Em,la.raycast(e,Cc);for(let o=0,a=Cc.length;o<a;o++){let c=Cc[o];c.instanceId=s,c.object=this,t.push(c)}Cc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ds(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Lo(new Float32Array(r*this.count),r,this.count,Ju,ji));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Us=class extends fi{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},el=new K,tl=new K,Cm=new yt,ua=new Eo,Ic=new _i,Ph=new K,Im=new K,Do=class extends mn{constructor(e=new wn,t=new Us){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)el.fromBufferAttribute(t,r-1),tl.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=el.distanceTo(tl);e.setAttribute("lineDistance",new Sn(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ic.copy(i.boundingSphere),Ic.applyMatrix4(r),Ic.radius+=s,e.ray.intersectsSphere(Ic)===!1)return;Cm.copy(r).invert(),ua.copy(e.ray).applyMatrix4(Cm);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=l){let p=h.getX(x),y=h.getX(x+1),w=Pc(this,e,ua,c,p,y);w&&t.push(w)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(d),p=Pc(this,e,ua,c,x,g);p&&t.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=l){let p=Pc(this,e,ua,c,x,x+1);p&&t.push(p)}if(this.isLineLoop){let x=Pc(this,e,ua,c,m-1,d);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Pc(n,e,t,i,r,s){let o=n.geometry.attributes.position;if(el.fromBufferAttribute(o,r),tl.fromBufferAttribute(o,s),t.distanceSqToSegment(el,tl,Ph,Im)>i)return;Ph.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Ph);if(!(c<e.near||c>e.far))return{distance:c,point:Im.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}var Pm=new K,Lm=new K,Ns=class extends Do{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Pm.fromBufferAttribute(t,r),Lm.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Pm.distanceTo(Lm);e.setAttribute("lineDistance",new Sn(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},nl=class extends Do{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ta=class extends fi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Dm=new yt,Uu=new Eo,Lc=new _i,Dc=new K,Os=class extends mn{constructor(e=new wn,t=new Ta){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Lc.copy(i.boundingSphere),Lc.applyMatrix4(r),Lc.radius+=s,e.ray.intersectsSphere(Lc)===!1)return;Dm.copy(r).invert(),Uu.copy(e.ray).applyMatrix4(Dm);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=f,x=d;m<x;m++){let g=l.getX(m);Dc.fromBufferAttribute(u,g),Um(Dc,g,c,r,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,x=d;m<x;m++)Dc.fromBufferAttribute(u,m),Um(Dc,m,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Um(n,e,t,i,r,s,o){let a=Uu.distanceSqToPoint(n);if(a<t){let c=new K;Uu.closestPointToPoint(n,c),c.applyMatrix4(i);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Fs=class extends Yn{constructor(e,t,i,r,s,o,a,c,l){super(e,t,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var il=class n extends wn{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],f=[],d=[],m=0,x=[],g=i/2,p=0;y(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Sn(u,3)),this.setAttribute("normal",new Sn(f,3)),this.setAttribute("uv",new Sn(d,2));function y(){let _=new K,R=new K,A=0,E=(t-e)/i;for(let U=0;U<=s;U++){let S=[],M=U/s,O=M*(t-e)+e;for(let L=0;L<=r;L++){let P=L/r,k=P*c+a,B=Math.sin(k),V=Math.cos(k);R.x=O*B,R.y=-M*i+g,R.z=O*V,u.push(R.x,R.y,R.z),_.set(B,E,V).normalize(),f.push(_.x,_.y,_.z),d.push(P,1-M),S.push(m++)}x.push(S)}for(let U=0;U<r;U++)for(let S=0;S<s;S++){let M=x[S][U],O=x[S+1][U],L=x[S+1][U+1],P=x[S][U+1];(e>0||S!==0)&&(h.push(M,O,P),A+=3),(t>0||S!==s-1)&&(h.push(O,L,P),A+=3)}l.addGroup(p,A,0),p+=A}function w(_){let R=m,A=new xt,E=new K,U=0,S=_===!0?e:t,M=_===!0?1:-1;for(let L=1;L<=r;L++)u.push(0,g*M,0),f.push(0,M,0),d.push(.5,.5),m++;let O=m;for(let L=0;L<=r;L++){let k=L/r*c+a,B=Math.cos(k),V=Math.sin(k);E.x=S*V,E.y=g*M,E.z=S*B,u.push(E.x,E.y,E.z),f.push(0,M,0),A.x=B*.5+.5,A.y=V*.5*M+.5,d.push(A.x,A.y),m++}for(let L=0;L<r;L++){let P=R+L,k=O+L;_===!0?h.push(k,k+1,P):h.push(k+1,k,P),U+=3}l.addGroup(p,U,_===!0?1:2),p+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var rl=class n extends wn{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let a=[],c=[],l=[],h=[],u=e,f=(t-e)/r,d=new K,m=new xt;for(let x=0;x<=r;x++){for(let g=0;g<=i;g++){let p=s+g/i*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,h.push(m.x,m.y)}u+=f}for(let x=0;x<r;x++){let g=x*(i+1);for(let p=0;p<i;p++){let y=p+g,w=y,_=y+i+1,R=y+i+2,A=y+1;a.push(w,_,A),a.push(_,R,A)}}this.setIndex(a),this.setAttribute("position",new Sn(c,3)),this.setAttribute("normal",new Sn(l,3)),this.setAttribute("uv",new Sn(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var sl=class n extends wn{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new K,f=new K,d=[],m=[],x=[],g=[];for(let p=0;p<=i;p++){let y=[],w=p/i,_=0;p===0&&o===0?_=.5/t:p===i&&c===Math.PI&&(_=-.5/t);for(let R=0;R<=t;R++){let A=R/t;u.x=-e*Math.cos(r+A*s)*Math.sin(o+w*a),u.y=e*Math.cos(o+w*a),u.z=e*Math.sin(r+A*s)*Math.sin(o+w*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(A+_,1-w),y.push(l++)}h.push(y)}for(let p=0;p<i;p++)for(let y=0;y<t;y++){let w=h[p][y+1],_=h[p][y],R=h[p+1][y],A=h[p+1][y+1];(p!==0||o>0)&&d.push(w,_,A),(p!==i-1||c<Math.PI)&&d.push(_,R,A)}this.setIndex(d),this.setAttribute("position",new Sn(m,3)),this.setAttribute("normal",new Sn(x,3)),this.setAttribute("uv",new Sn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Sr=class extends fi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jm,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},yi=class extends Sr{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new xt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ti(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new gt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new gt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new gt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Uc(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function IM(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function PM(n){function e(r,s){return n[r]-n[s]}let t=n.length,i=new Array(t);for(let r=0;r!==t;++r)i[r]=r;return i.sort(e),i}function Nm(n,e,t){let i=n.length,r=new n.constructor(i);for(let s=0,o=0;o!==i;++s){let a=t[s]*e;for(let c=0;c!==e;++c)r[o++]=n[a+c]}return r}function h0(n,e,t,i){let r=1,s=n[0];for(;s!==void 0&&s[i]===void 0;)s=n[r++];if(s===void 0)return;let o=s[i];if(o!==void 0)if(Array.isArray(o))do o=s[i],o!==void 0&&(e.push(s.time),t.push.apply(t,o)),s=n[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[i],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=n[r++];while(s!==void 0);else do o=s[i],o!==void 0&&(e.push(s.time),t.push(o)),s=n[r++];while(s!==void 0)}var Jr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Nu=class extends Jr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sp,endingEnd:Sp}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case wp:s=e,a=2*t-i;break;case Tp:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case wp:o=e,c=2*i-t;break;case Tp:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(i-t)/(r-t),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,y=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,w=(-1-d)*g+(1.5+d)*x+.5*m,_=d*g-d*x;for(let R=0;R!==a;++R)s[R]=p*o[h+R]+y*o[l+R]+w*o[c+R]+_*o[u+R];return s}},Ou=class extends Jr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(i-t)/(r-t),u=1-h;for(let f=0;f!==a;++f)s[f]=o[l+f]*u+o[c+f]*h;return s}},Fu=class extends Jr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ni=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Uc(t,this.TimeBufferType),this.values=Uc(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Uc(e.times,Array),values:Uc(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Fu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ou(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Nu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case wo:t=this.InterpolantFactoryMethodDiscrete;break;case To:t=this.InterpolantFactoryMethodLinear;break;case th:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wo;case this.InterpolantFactoryMethodLinear:return To;case this.InterpolantFactoryMethodSmooth:return th}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&IM(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===th,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(r)c=!0;else{let u=a*i,f=u-i,d=u+i;for(let m=0;m!==i;++m){let x=t[u+m];if(x!==t[f+m]||x!==t[d+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Ni.prototype.TimeBufferType=Float32Array;Ni.prototype.ValueBufferType=Float32Array;Ni.prototype.DefaultInterpolation=To;var Qr=class extends Ni{constructor(e,t,i){super(e,t,i)}};Qr.prototype.ValueTypeName="bool";Qr.prototype.ValueBufferType=Array;Qr.prototype.DefaultInterpolation=wo;Qr.prototype.InterpolantFactoryMethodLinear=void 0;Qr.prototype.InterpolantFactoryMethodSmooth=void 0;var ol=class extends Ni{};ol.prototype.ValueTypeName="color";var wr=class extends Ni{};wr.prototype.ValueTypeName="number";var ku=class extends Jr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(r-t),l=e*a;for(let h=l+a;l!==h;l+=4)On.slerpFlat(s,0,o,l-a,o,l,c);return s}},Tr=class extends Ni{InterpolantFactoryMethodLinear(e){return new ku(this.times,this.values,this.getValueSize(),e)}};Tr.prototype.ValueTypeName="quaternion";Tr.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends Ni{constructor(e,t,i){super(e,t,i)}};es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=wo;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var Ar=class extends Ni{};Ar.prototype.ValueTypeName="vector";var al=class{constructor(e="",t=-1,i=[],r=ix){this.name=e,this.tracks=i,this.duration=t,this.blendMode=r,this.uuid=Ji(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,r=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(DM(i[o]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],i=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,o=i.length;s!==o;++s)t.push(Ni.toJSON(i[s]));return r}static CreateFromMorphTargetSequence(e,t,i,r){let s=t.length,o=[];for(let a=0;a<s;a++){let c=[],l=[];c.push((a+s-1)%s,a,(a+1)%s),l.push(0,1,0);let h=PM(c);c=Nm(c,1,h),l=Nm(l,1,h),!r&&c[0]===0&&(c.push(s),l.push(l[0])),o.push(new wr(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let r=e;i=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<i.length;r++)if(i[r].name===t)return i[r];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let r={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(s);if(h&&h.length>1){let u=h[1],f=r[u];f||(r[u]=f=[]),f.push(l)}}let o=[];for(let a in r)o.push(this.CreateFromMorphTargetSequence(a,r[a],t,i));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(u,f,d,m,x){if(d.length!==0){let g=[],p=[];h0(d,g,p,m),g.length!==0&&x.push(new u(f,g,p))}},r=[],s=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let x=0;x<f[m].morphTargets.length;x++)d[f[m].morphTargets[x]]=-1;for(let x in d){let g=[],p=[];for(let y=0;y!==f[m].morphTargets.length;++y){let w=f[m];g.push(w.time),p.push(w.morphTarget===x?1:0)}r.push(new wr(".morphTargetInfluence["+x+"]",g,p))}c=d.length*o}else{let d=".bones["+t[u].name+"]";i(Ar,d+".position",f,"pos",r),i(Tr,d+".quaternion",f,"rot",r),i(Ar,d+".scale",f,"scl",r)}}return r.length===0?null:new this(s,c,r,a)}resetDuration(){let e=this.tracks,t=0;for(let i=0,r=e.length;i!==r;++i){let s=this.tracks[i];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function LM(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return wr;case"vector":case"vector2":case"vector3":case"vector4":return Ar;case"color":return ol;case"quaternion":return Tr;case"bool":case"boolean":return Qr;case"string":return es}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function DM(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=LM(n.type);if(n.times===void 0){let t=[],i=[];h0(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var qr={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Bu=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}},UM=new Bu,Er=class{constructor(e){this.manager=e!==void 0?e:UM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Er.DEFAULT_MATERIAL_NAME="__DEFAULT";var gr={},zu=class extends Error{constructor(e,t){super(e),this.response=t}},Aa=class extends Er{constructor(e){super(e)}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=qr.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(gr[e]!==void 0){gr[e].push({onLoad:t,onProgress:i,onError:r});return}gr[e]=[],gr[e].push({onLoad:t,onProgress:i,onError:r});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=gr[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,x=0,g=new ReadableStream({start(p){y();function y(){u.read().then(({done:w,value:_})=>{if(w)p.close();else{x+=_.byteLength;let R=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:d});for(let A=0,E=h.length;A<E;A++){let U=h[A];U.onProgress&&U.onProgress(R)}p.enqueue(_),y()}},w=>{p.error(w)})}}});return new Response(g)}else throw new zu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{qr.add(e,l);let h=gr[e];delete gr[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=gr[e];if(h===void 0)throw this.manager.itemError(e),l;delete gr[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Hu=class extends Er{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=qr.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;let a=Ma("img");function c(){h(),qr.add(e,this),t&&t(this),s.manager.itemEnd(e)}function l(u){h(),r&&r(u),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}};var Uo=class extends Er{constructor(e){super(e)}load(e,t,i,r){let s=new Yn,o=new Hu(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}},No=class extends mn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new gt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var Lh=new yt,Om=new K,Fm=new K,Ea=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.map=null,this.mapPass=null,this.matrix=new yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ba,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new Zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Om.setFromMatrixPosition(e.matrixWorld),t.position.copy(Om),Fm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fm),t.updateMatrixWorld(),Lh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lh),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Lh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Vu=class extends Ea{constructor(){super(new In(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=Ao*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},cl=class extends No{constructor(e,t,i=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Vu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},km=new yt,fa=new K,Dh=new K,Gu=class extends Ea{constructor(){super(new In(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new xt(4,2),this._viewportCount=6,this._viewports=[new Zt(2,1,1,1),new Zt(0,1,1,1),new Zt(3,1,1,1),new Zt(1,1,1,1),new Zt(3,0,1,1),new Zt(1,0,1,1)],this._cubeDirections=[new K(1,0,0),new K(-1,0,0),new K(0,0,1),new K(0,0,-1),new K(0,1,0),new K(0,-1,0)],this._cubeUps=[new K(0,1,0),new K(0,1,0),new K(0,1,0),new K(0,1,0),new K(0,0,1),new K(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),fa.setFromMatrixPosition(e.matrixWorld),i.position.copy(fa),Dh.copy(i.position),Dh.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Dh),i.updateMatrixWorld(),r.makeTranslation(-fa.x,-fa.y,-fa.z),km.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(km)}},Oo=class extends No{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Gu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Wu=class extends Ea{constructor(){super(new Zr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fo=class extends No{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new Wu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},ll=class extends No{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var ts=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let i=0,r=e.length;i<r;i++)t+=String.fromCharCode(e[i]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var hl=class extends Er{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=qr.get(e);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),s.manager.itemEnd(e)}).catch(l=>{r&&r(l)});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return qr.add(e,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){r&&r(l),qr.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});qr.add(e,c),s.manager.itemStart(e)}};var sf="\\[\\]\\.:\\/",NM=new RegExp("["+sf+"]","g"),of="[^"+sf+"]",OM="[^"+sf.replace("\\.","")+"]",FM=/((?:WC+[\/:])*)/.source.replace("WC",of),kM=/(WCOD+)?/.source.replace("WCOD",OM),BM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",of),zM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",of),HM=new RegExp("^"+FM+kM+BM+zM+"$"),VM=["material","materials","bones","map"],Xu=class{constructor(e,t,i){let r=i||an.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},an=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(NM,"")}static parseTrackName(e){let t=HM.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);VM.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};an.Composite=Xu;an.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};an.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};an.prototype.GetterByBindingType=[an.prototype._getValue_direct,an.prototype._getValue_array,an.prototype._getValue_arrayElement,an.prototype._getValue_toArray];an.prototype.SetterByBindingTypeAndVersioning=[[an.prototype._setValue_direct,an.prototype._setValue_direct_setNeedsUpdate,an.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[an.prototype._setValue_array,an.prototype._setValue_array_setNeedsUpdate,an.prototype._setValue_array_setMatrixWorldNeedsUpdate],[an.prototype._setValue_arrayElement,an.prototype._setValue_arrayElement_setNeedsUpdate,an.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[an.prototype._setValue_fromArray,an.prototype._setValue_fromArray_setNeedsUpdate,an.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cS=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:qu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=qu);function af(n,e){if(e===jm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Ra||e===fl){let t=n.getIndex();if(t===null){let o=[],a=n.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);n.setIndex(o),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,r=[];if(e===Ra)for(let o=1;o<=i;o++)r.push(t.getX(0)),r.push(t.getX(o)),r.push(t.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(r.push(t.getX(o)),r.push(t.getX(o+1)),r.push(t.getX(o+2))):(r.push(t.getX(o+2)),r.push(t.getX(o+1)),r.push(t.getX(o)));r.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=n.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}var ml=class extends Er{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new pf(t)}),this.register(function(t){return new mf(t)}),this.register(function(t){return new wf(t)}),this.register(function(t){return new Tf(t)}),this.register(function(t){return new Af(t)}),this.register(function(t){return new xf(t)}),this.register(function(t){return new vf(t)}),this.register(function(t){return new _f(t)}),this.register(function(t){return new yf(t)}),this.register(function(t){return new df(t)}),this.register(function(t){return new Mf(t)}),this.register(function(t){return new gf(t)}),this.register(function(t){return new Sf(t)}),this.register(function(t){return new bf(t)}),this.register(function(t){return new uf(t)}),this.register(function(t){return new Ef(t)}),this.register(function(t){return new Rf(t)})}load(e,t,i,r){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=ts.extractUrlBase(e);o=ts.resolveURL(l,this.path)}else o=ts.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){r?r(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new Aa(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,o,function(h){t(h),s.manager.itemEnd(e)},a)}catch(h){a(h)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,r){let s,o={},a={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===m0){try{o[Nt.KHR_BINARY_GLTF]=new Cf(e)}catch(u){r&&r(u);return}s=JSON.parse(o[Nt.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Of(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],f=s.extensionsRequired||[];switch(u){case Nt.KHR_MATERIALS_UNLIT:o[u]=new ff;break;case Nt.KHR_DRACO_MESH_COMPRESSION:o[u]=new If(s,this.dracoLoader);break;case Nt.KHR_TEXTURE_TRANSFORM:o[u]=new Pf;break;case Nt.KHR_MESH_QUANTIZATION:o[u]=new Lf;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(i,r)}parseAsync(e,t){let i=this;return new Promise(function(r,s){i.parse(e,t,r,s)})}};function WM(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}var Nt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},uf=class{constructor(e){this.parser=e,this.name=Nt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,r=t.length;i<r;i++){let s=t[i];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,r=t.cache.get(i);if(r)return r;let s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],l,h=new gt(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],ii);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Fo(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Oo(h),l.distance=u;break;case"spot":l=new cl(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Rr(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),r=Promise.resolve(l),t.cache.add(i,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,s=i.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return i._getNodeRef(t.cache,a,c)})}},ff=class{constructor(){this.name=Nt.KHR_MATERIALS_UNLIT}getMaterialType(){return Ui}extendParams(e,t,i){let r=[];e.color=new gt(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],ii),e.opacity=o[3]}s.baseColorTexture!==void 0&&r.push(i.assignTexture(e,"map",s.baseColorTexture,xn))}return Promise.all(r)}},df=class{constructor(e){this.parser=e,this.name=Nt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},pf=class{constructor(e){this.parser=e,this.name=Nt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:yi}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(i.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(i.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(i.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new xt(a,a)}return Promise.all(s)}},mf=class{constructor(e){this.parser=e,this.name=Nt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:yi}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},gf=class{constructor(e){this.parser=e,this.name=Nt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:yi}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(i.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(i.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}},xf=class{constructor(e){this.parser=e,this.name=Nt.KHR_MATERIALS_SHEEN}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:yi}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new gt(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=r.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],ii)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(i.assignTexture(t,"sheenColorMap",o.sheenColorTexture,xn)),o.sheenRoughnessTexture!==void 0&&s.push(i.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}},vf=class{constructor(e){this.parser=e,this.name=Nt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:yi}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(i.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}},_f=class{constructor(e){this.parser=e,this.name=Nt.KHR_MATERIALS_VOLUME}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:yi}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(i.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new gt().setRGB(a[0],a[1],a[2],ii),Promise.all(s)}},yf=class{constructor(e){this.parser=e,this.name=Nt.KHR_MATERIALS_IOR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:yi}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},Mf=class{constructor(e){this.parser=e,this.name=Nt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:yi}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(i.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new gt().setRGB(a[0],a[1],a[2],ii),o.specularColorTexture!==void 0&&s.push(i.assignTexture(t,"specularColorMap",o.specularColorTexture,xn)),Promise.all(s)}},bf=class{constructor(e){this.parser=e,this.name=Nt.EXT_MATERIALS_BUMP}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:yi}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(i.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}},Sf=class{constructor(e){this.parser=e,this.name=Nt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:yi}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(i.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}},wf=class{constructor(e){this.parser=e,this.name=Nt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,r=i.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},Tf=class{constructor(e){this.parser=e,this.name=Nt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,r=i.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],c=i.textureLoader;if(a.uri){let l=i.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return i.loadTextureImage(e,o.source,c);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Af=class{constructor(e){this.parser=e,this.name=Nt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,r=i.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],c=i.textureLoader;if(a.uri){let l=i.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return i.loadTextureImage(e,o.source,c);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Ef=class{constructor(e){this.name=Nt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let r=i.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let c=r.byteOffset||0,l=r.byteLength||0,h=r.count,u=r.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,r.mode,r.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,r.mode,r.filter),d})})}else return null}},Rf=class{constructor(e){this.name=Nt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let r=t.meshes[i.mesh];for(let l of r.primitives)if(l.mode!==Oi.TRIANGLES&&l.mode!==Oi.TRIANGLE_STRIP&&l.mode!==Oi.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let m of u){let x=new yt,g=new K,p=new On,y=new K(1,1,1),w=new Qc(m.geometry,m.material,f);for(let _=0;_<f;_++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,_),c.SCALE&&y.fromBufferAttribute(c.SCALE,_),w.setMatrixAt(_,x.compose(g,p,y));for(let _ in c)if(_==="_COLOR_0"){let R=c[_];w.instanceColor=new Ds(R.array,R.itemSize,R.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&m.geometry.setAttribute(_,c[_]);mn.prototype.copy.call(w,m),this.parser.assignFinalMaterial(w),d.push(w)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},m0="glTF",Ca=12,u0={JSON:1313821514,BIN:5130562},Cf=class{constructor(e){this.name=Nt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ca),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==m0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-Ca,s=new DataView(e,Ca),o=0;for(;o<r;){let a=s.getUint32(o,!0);o+=4;let c=s.getUint32(o,!0);if(o+=4,c===u0.JSON){let l=new Uint8Array(e,Ca+o,a);this.content=i.decode(l)}else if(c===u0.BIN){let l=Ca+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},If=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Nt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=Uf[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Uf[h]||h.toLowerCase();if(o[h]!==void 0){let f=i.accessors[e.attributes[h]],d=Bo[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,f){r.decodeDracoFile(h,function(d){for(let m in d.attributes){let x=d.attributes[m],g=c[m];g!==void 0&&(x.normalized=g)}u(d)},a,l,ii,f)})})}},Pf=class{constructor(){this.name=Nt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Lf=class{constructor(){this.name=Nt.KHR_MESH_QUANTIZATION}},gl=class extends Jr{constructor(e,t,i,r){super(e,t,i,r)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let o=0;o!==r;o++)t[o]=i[s+o];return t}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=r-t,u=(i-t)/h,f=u*u,d=f*u,m=e*l,x=m-l,g=-2*d+3*f,p=d-f,y=1-g,w=p-f+u;for(let _=0;_!==a;_++){let R=o[x+_+a],A=o[x+_+c]*h,E=o[m+_+a],U=o[m+_]*h;s[_]=y*R+w*A+g*E+p*U}return s}},XM=new On,Df=class extends gl{interpolate_(e,t,i,r){let s=super.interpolate_(e,t,i,r);return XM.fromArray(s).normalize().toArray(s),s}},Oi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Bo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},f0={9728:ni,9729:ui,9984:Yu,9985:ma,9986:fo,9987:tr},d0={33071:_r,33648:_a,10497:Cs},cf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Uf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ns={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},qM={CUBICSPLINE:void 0,LINEAR:To,STEP:wo},lf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function $M(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Sr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:nr})),n.DefaultMaterial}function Bs(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Rr(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function YM(n,e,t){let i=!1,r=!1,s=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(r=!0),u.COLOR_0!==void 0&&(s=!0),i&&r&&s)break}if(!i&&!r&&!s)return Promise.resolve(n);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(i){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):n.attributes.position;o.push(f)}if(r){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):n.attributes.normal;a.push(f)}if(s){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):n.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return i&&(n.morphAttributes.position=h),r&&(n.morphAttributes.normal=u),s&&(n.morphAttributes.color=f),n.morphTargetsRelative=!0,n})}function KM(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,r=t.length;i<r;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function ZM(n){let e,t=n.extensions&&n.extensions[Nt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+hf(t.attributes):e=n.indices+":"+hf(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,r=n.targets.length;i<r;i++)e+=":"+hf(n.targets[i]);return e}function hf(n){let e="",t=Object.keys(n).sort();for(let i=0,r=t.length;i<r;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Nf(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function jM(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var JM=new yt,Of=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new WM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,r=-1,s=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);r=i&&c?parseInt(c[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&r<17||s&&o<98?this.textureLoader=new Uo(this.options.manager):this.textureLoader=new hl(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Aa(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:i,userData:{}};return Bs(s,a,r),Rr(a,r),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let o=t[r].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let o=e[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let r=i.clone(),s=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())s(h,a.children[l])};return s(i,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let r=e(t[i]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&i.push(s)}return i}getDependency(e,t){let i=e+":"+t,r=this.cache.get(i);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(i,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Nt.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,o){i.load(ts.resolveURL(t.uri,r.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let r=t.byteLength||0,s=t.byteOffset||0;return i.slice(s,s+r)})}loadAccessor(e){let t=this,i=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let o=cf[r.type],a=Bo[r.componentType],c=r.normalized===!0,l=new a(r.count*o);return Promise.resolve(new Jt(l,o,c))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],c=cf[r.type],l=Bo[r.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=r.byteOffset||0,d=r.bufferView!==void 0?i.bufferViews[r.bufferView].byteStride:void 0,m=r.normalized===!0,x,g;if(d&&d!==u){let p=Math.floor(f/d),y="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+p+":"+r.count,w=t.cache.get(y);w||(x=new l(a,p*d,r.count*d/h),w=new Po(x,d/h),t.cache.add(y,w)),g=new Ls(w,c,f%d/h,m)}else a===null?x=new l(r.count*c):x=new l(a,f,r.count*c),g=new Jt(x,c,m);if(r.sparse!==void 0){let p=cf.SCALAR,y=Bo[r.sparse.indices.componentType],w=r.sparse.indices.byteOffset||0,_=r.sparse.values.byteOffset||0,R=new y(o[1],w,r.sparse.count*p),A=new l(o[2],_,r.sparse.count*c);a!==null&&(g=new Jt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let E=0,U=R.length;E<U;E++){let S=R[E];if(g.setX(S,A[E*c]),c>=2&&g.setY(S,A[E*c+1]),c>=3&&g.setZ(S,A[E*c+2]),c>=4&&g.setW(S,A[E*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,i=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let c=i.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,i){let r=this,s=this.json,o=s.textures[e],a=s.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(s.samplers||{})[o.sampler]||{};return h.magFilter=f0[f.magFilter]||ui,h.minFilter=f0[f.minFilter]||tr,h.wrapS=d0[f.wrapS]||Cs,h.wrapT=d0[f.wrapT]||Cs,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==ni&&h.minFilter!==ui,r.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let i=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=r.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=i.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let m=f;t.isImageBitmapLoader===!0&&(m=function(x){let g=new Yn(x);g.needsUpdate=!0,f(g)}),t.load(ts.resolveURL(u,s.path),m,void 0,d)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),Rr(u,o),u.userData.mimeType=o.mimeType||jM(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,i,r){let s=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),s.extensions[Nt.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[Nt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=s.associations.get(o);o=s.extensions[Nt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,c)}}return r!==void 0&&(o.colorSpace=r),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,c=this.cache.get(a);c||(c=new Ta,fi.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(a,c)),i=c}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,c=this.cache.get(a);c||(c=new Us,fi.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(a,c)),i=c}if(r||s||o){let a="ClonedMaterial:"+i.uuid+":";r&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=i.clone(),s&&(c.vertexColors=!0),o&&(c.flatShading=!0),r&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(i))),i=c}e.material=i}getMaterialType(){return Sr}loadMaterial(e){let t=this,i=this.json,r=this.extensions,s=i.materials[e],o,a={},c=s.extensions||{},l=[];if(c[Nt.KHR_MATERIALS_UNLIT]){let u=r[Nt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,s,t))}else{let u=s.pbrMetallicRoughness||{};if(a.color=new gt(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],ii),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,xn)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=hi);let h=s.alphaMode||lf.OPAQUE;if(h===lf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===lf.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==Ui&&(l.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new xt(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&o!==Ui&&(l.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==Ui){let u=s.emissiveFactor;a.emissive=new gt().setRGB(u[0],u[1],u[2],ii)}return s.emissiveTexture!==void 0&&o!==Ui&&l.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,xn)),Promise.all(l).then(function(){let u=new o(a);return s.name&&(u.name=s.name),Rr(u,s),t.associations.set(u,{materials:e}),s.extensions&&Bs(r,u,s),u})}createUniqueName(e){let t=an.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,r=this.primitiveCache;function s(a){return i[Nt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return p0(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=ZM(l),u=r[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[Nt.KHR_DRACO_MESH_COMPRESSION]?f=s(l):f=p0(new wn,l,t),r[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,r=this.extensions,s=i.meshes[e],o=s.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?$M(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,m=h.length;d<m;d++){let x=h[d],g=o[d],p,y=l[d];if(g.mode===Oi.TRIANGLES||g.mode===Oi.TRIANGLE_STRIP||g.mode===Oi.TRIANGLE_FAN||g.mode===void 0)p=s.isSkinnedMesh===!0?new jc(x,y):new Ft(x,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===Oi.TRIANGLE_STRIP?p.geometry=af(p.geometry,fl):g.mode===Oi.TRIANGLE_FAN&&(p.geometry=af(p.geometry,Ra));else if(g.mode===Oi.LINES)p=new Ns(x,y);else if(g.mode===Oi.LINE_STRIP)p=new Do(x,y);else if(g.mode===Oi.LINE_LOOP)p=new nl(x,y);else if(g.mode===Oi.POINTS)p=new Os(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&KM(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),Rr(p,s),g.extensions&&Bs(r,p,g),t.assignFinalMaterial(p),u.push(p)}for(let d=0,m=u.length;d<m;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return s.extensions&&Bs(r,u[0],s),u[0];let f=new Pi;s.extensions&&Bs(r,f,s),t.associations.set(f,{meshes:e});for(let d=0,m=u.length;d<m;d++)f.add(u[d]);return f})}loadCamera(e){let t,i=this.json.cameras[e],r=i[i.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new In(e0.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):i.type==="orthographic"&&(t=new Zr(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Rr(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let r=0,s=t.joints.length;r<s;r++)i.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(r){let s=r.pop(),o=r,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let f=new yt;s!==null&&f.fromArray(s.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Jc(a,c)})}loadAnimation(e){let t=this.json,i=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=r.channels.length;u<f;u++){let d=r.channels[u],m=r.samplers[d.sampler],x=d.target,g=x.node,p=r.parameters!==void 0?r.parameters[m.input]:m.input,y=r.parameters!==void 0?r.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",y)),l.push(m),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],m=u[2],x=u[3],g=u[4],p=[];for(let y=0,w=f.length;y<w;y++){let _=f[y],R=d[y],A=m[y],E=x[y],U=g[y];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();let S=i._createAnimationTracks(_,R,A,E,U);if(S)for(let M=0;M<S.length;M++)p.push(S[M])}return new al(s,void 0,p)})}createNodeMesh(e){let t=this.json,i=this,r=t.nodes[e];return r.mesh===void 0?null:i.getDependency("mesh",r.mesh).then(function(s){let o=i._getNodeRef(i.meshCache,r.mesh,s);return r.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=r.weights.length;c<l;c++)a.morphTargetInfluences[c]=r.weights[c]}),o})}loadNode(e){let t=this.json,i=this,r=t.nodes[e],s=i._loadNodeShallow(e),o=[],a=r.children||[];for(let l=0,h=a.length;l<h;l++)o.push(i.getDependency("node",a[l]));let c=r.skin===void 0?Promise.resolve(null):i.getDependency("skin",r.skin);return Promise.all([s,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,JM)});for(let d=0,m=u.length;d<m;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?r.createUniqueName(s.name):"",a=[],c=r._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),s.camera!==void 0&&a.push(r.getDependency("camera",s.camera).then(function(l){return r._getNodeRef(r.cameraCache,s.camera,l)})),r._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(s.isBone===!0?h=new wa:l.length>1?h=new Pi:l.length===1?h=l[0]:h=new mn,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(s.name&&(h.userData.name=s.name,h.name=o),Rr(h,s),s.extensions&&Bs(i,h,s),s.matrix!==void 0){let u=new yt;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return r.associations.has(h)||r.associations.set(h,{}),r.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],r=this,s=new Pi;i.name&&(s.name=r.createUniqueName(i.name)),Rr(s,i),i.extensions&&Bs(t,s,i);let o=i.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(r.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)s.add(c[h]);let l=h=>{let u=new Map;for(let[f,d]of r.associations)(f instanceof fi||f instanceof Yn)&&u.set(f,d);return h.traverse(f=>{let d=r.associations.get(f);d!=null&&u.set(f,d)}),u};return r.associations=l(s),s})}_createAnimationTracks(e,t,i,r,s){let o=[],a=e.name?e.name:e.uuid,c=[];ns[s.path]===ns.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(ns[s.path]){case ns.weights:l=wr;break;case ns.rotation:l=Tr;break;case ns.position:case ns.scale:l=Ar;break;default:switch(i.itemSize){case 1:l=wr;break;case 2:case 3:default:l=Ar;break}break}let h=r.interpolation!==void 0?qM[r.interpolation]:To,u=this._getArrayFromAccessor(i);for(let f=0,d=c.length;f<d;f++){let m=new l(c[f]+"."+ns[s.path],t.array,u,h);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=Nf(t.constructor),r=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)r[s]=t[s]*i;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let r=this instanceof Tr?Df:gl;return new r(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function QM(n,e,t){let i=e.attributes,r=new Li;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(r.set(new K(c[0],c[1],c[2]),new K(l[0],l[1],l[2])),a.normalized){let h=Nf(Bo[a.componentType]);r.min.multiplyScalar(h),r.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new K,c=new K;for(let l=0,h=s.length;l<h;l++){let u=s[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let x=Nf(Bo[f.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(a)}n.boundingBox=r;let o=new _i;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,n.boundingSphere=o}function p0(n,e,t){let i=e.attributes,r=[];function s(o,a){return t.getDependency("accessor",o).then(function(c){n.setAttribute(a,c)})}for(let o in i){let a=Uf[o]||o.toLowerCase();a in n.attributes||r.push(s(i[o],a))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});r.push(o)}return Ot.workingColorSpace!==ii&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ot.workingColorSpace}" not supported.`),Rr(n,e),QM(n,e,t),Promise.all(r).then(function(){return e.targets!==void 0?YM(n,e.targets,t):n})}var xl=class extends jr{constructor(){super();let e=new Ps;e.deleteAttribute("uv");let t=new Sr({side:$n}),i=new Sr,r=new Oo(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new Ft(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new Ft(e,i);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new Ft(e,i);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let c=new Ft(e,i);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);let l=new Ft(e,i);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let h=new Ft(e,i);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new Ft(e,i);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let f=new Ft(e,zo(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);let d=new Ft(e,zo(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);let m=new Ft(e,zo(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let x=new Ft(e,zo(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let g=new Ft(e,zo(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);let p=new Ft(e,zo(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function zo(n){let e=new Ui;return e.color.setScalar(n),e}var vl=(n,e)=>[n[0]-e[0],n[1]-e[1],n[2]-e[2]],Ia=n=>Math.hypot(n[0],n[1],n[2]),eb=(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],vn=(n,e,t)=>n<e?e:n>t?t:n;function _0(n){let e=new Uint8Array(512),t=n*9301+49297;for(let o=0;o<256;o++)t=(t*9301+49297)%233280,e[o]=o;for(let o=255;o>0;o--){t=(t*9301+49297)%233280;let a=Math.floor(t/233280*(o+1));[e[o],e[a]]=[e[a],e[o]]}for(let o=0;o<256;o++)e[o+256]=e[o];let i=o=>o*o*(3-2*o),r=(o,a)=>e[e[o&255]+(a&255)]/255,s=(o,a)=>{let c=Math.floor(o),l=Math.floor(a),h=i(o-c),u=i(a-l),f=r(c,l),d=r(c+1,l),m=r(c,l+1),x=r(c+1,l+1);return f+(d-f)*h+(m-f)*u+(f-d-m+x)*h*u};return(o,a,c=5)=>{let l=0,h=.5,u=1;for(let f=0;f<c;f++)l+=h*s(o*u,a*u),h*=.5,u*=2;return l}}var di=(n,e,t)=>[n[0]+(e[0]-n[0])*t,n[1]+(e[1]-n[1])*t,n[2]+(e[2]-n[2])*t],g0={mercury:{kind:"rock",c:[[.38,.36,.34],[.62,.6,.57]],crater:1},venus:{kind:"swirl",c:[[.86,.72,.45],[.98,.9,.7]]},jupiter:{kind:"bands",c:[[.62,.45,.32],[.93,.88,.8],[.78,.62,.46]],spot:[-.39,.35,[.75,.36,.25]],turb:.35},saturn:{kind:"bands",c:[[.78,.68,.48],[.95,.88,.7],[.86,.76,.56]],turb:.12},uranus:{kind:"bands",c:[[.6,.83,.88],[.7,.9,.93],[.64,.86,.9]],turb:.03},neptune:{kind:"bands",c:[[.24,.38,.85],[.4,.55,.95],[.3,.45,.9]],spot:[-.35,.6,[.12,.2,.5]],turb:.1},io:{kind:"speck",c:[[.9,.82,.35],[.95,.6,.2],[.2,.15,.1]]},europa:{kind:"crack",c:[[.86,.82,.75],[.58,.4,.28]]},ganymede:{kind:"rock",c:[[.42,.38,.33],[.7,.66,.6]],crater:.6},callisto:{kind:"rock",c:[[.26,.23,.2],[.5,.46,.42]],crater:1},titan:{kind:"swirl",c:[[.78,.52,.22],[.9,.66,.32]]},enceladus:{kind:"crack",c:[[.95,.96,.98],[.7,.8,.9]]},triton:{kind:"rock",c:[[.72,.62,.6],[.9,.84,.8]],crater:.3},pluto:{kind:"rock",c:[[.55,.42,.32],[.92,.86,.78]],crater:.4,heart:!0},charon:{kind:"rock",c:[[.45,.43,.42],[.66,.64,.62]],crater:.7},phobos:{kind:"rock",c:[[.28,.26,.24],[.45,.42,.4]],crater:1},deimos:{kind:"rock",c:[[.33,.3,.28],[.5,.47,.44]],crater:.8}};function tb(n){let e=g0[n]||g0.charon,t=e.kind==="bands"?1024:512,i=t/2,r=document.createElement("canvas");r.width=t,r.height=i;let s=r.getContext("2d"),o=s.createImageData(t,i),a=o.data,c=_0(n.length*31+n.charCodeAt(0)),l=16;for(let u=0;u<i;u++){let f=(.5-(u+.5)/i)*Math.PI,d=u/i*l*.5;for(let m=0;m<t;m++){let x=m/t*l,g;if(e.kind==="bands"){let y=c(x*.5,d*.5,4)-.5,w=Math.sin(f*14+y*e.turb*18)*.5+.5,_=Math.sin(f*37+y*e.turb*30)*.5+.5;g=di(di(e.c[0],e.c[1],w),e.c[2],_*.45);let R=Math.abs(f)/(Math.PI/2);if(g=di(g,di(e.c[0],[.4,.4,.45],.4),Math.max(0,R-.75)*2),e.spot){let A=(f-e.spot[0])/.09,E=Math.atan2(Math.sin(m/t*2*Math.PI-e.spot[1]*6.28),Math.cos(m/t*2*Math.PI-e.spot[1]*6.28))/.16,U=A*A+E*E;U<1&&(g=di(g,e.spot[2],(1-U)*.9))}}else if(e.kind==="swirl"){let y=c(x*.4,d*.8,5),w=Math.sin(f*6+y*6)*.5+.5;g=di(e.c[0],e.c[1],w*.7+y*.3)}else if(e.kind==="speck"){let y=c(x,d,5),w=c(x*4,d*4,2);g=di(e.c[0],e.c[1],vn((y-.45)*3,0,1)),w>.72&&(g=di(g,e.c[2],vn((w-.72)*6,0,1)))}else if(e.kind==="crack"){let y=c(x,d,4),w=Math.abs(c(x*2.3,d*2.3,3)-.5);g=di(e.c[0],e.c[1],vn((.03-w)*30,0,1)*.8+(y-.5)*.2)}else{let y=c(x,d,6);if(g=di(e.c[0],e.c[1],vn((y-.3)*1.6,0,1)),e.crater){let w=c(x*6,d*6,2);w>.7&&(g=di(g,e.c[1],(w-.7)*2.5*e.crater)),w<.25&&(g=di(g,e.c[0],(.25-w)*2*e.crater))}if(e.heart){let w=(m/t-.5)/.09,_=(f-.25)/.35;w*w+_*_<1&&(g=di(g,[.96,.93,.88],.85))}}let p=(u*t+m)*4;a[p]=g[0]*255,a[p+1]=g[1]*255,a[p+2]=g[2]*255,a[p+3]=255}}s.putImageData(o,0,0);let h=new Fs(r);return h.colorSpace=xn,h.anisotropy=4,h}function nb(n){let t=document.createElement("canvas");t.width=512,t.height=1;let i=t.getContext("2d"),r=i.createImageData(512,1),s=r.data,o=_0(7);for(let c=0;c<512;c++){let l=c/512,h,u;n==="saturn"?(h=l<.22?.18:l<.58?.85:l<.63?.06:l<.93?.6:.15,u=l<.22?[.55,.5,.45]:[.86,.79,.66]):(h=Math.abs(Math.sin(l*40))>.92?.5:.04,u=[.6,.65,.7]),h*=.75+.5*o(l*60,.5,3),s[c*4]=u[0]*255,s[c*4+1]=u[1]*255,s[c*4+2]=u[2]*255,s[c*4+3]=vn(h,0,1)*255}i.putImageData(r,0,0);let a=new Fs(t);return a.colorSpace=xn,a}function ib(){let e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d"),i=t.createRadialGradient(256/2,256/2,0,256/2,256/2,256/2);return i.addColorStop(0,"rgba(255,255,250,1)"),i.addColorStop(.08,"rgba(255,246,220,0.9)"),i.addColorStop(.25,"rgba(255,214,150,0.28)"),i.addColorStop(.6,"rgba(255,170,90,0.06)"),i.addColorStop(1,"rgba(255,150,80,0)"),t.fillStyle=i,t.fillRect(0,0,256,256),new Fs(e)}var x0=`
#include <common>
#include <logdepthbuf_pars_vertex>
varying vec3 vN; varying vec3 vP; varying vec2 vUv;
void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vP = wp.xyz; vN = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
  #include <logdepthbuf_vertex>
}`,rb=`
#include <common>
#include <logdepthbuf_pars_fragment>
uniform sampler2D map; uniform sampler2D night; uniform sampler2D clouds;
uniform float hasNight, hasClouds, cloudRot, sunK, isSun;
uniform vec3 sunPos, atmo, tint;
varying vec3 vN; varying vec3 vP; varying vec2 vUv;
void main() {
  #include <logdepthbuf_fragment>
  vec3 N = normalize(vN), L = normalize(sunPos - vP), V = normalize(cameraPosition - vP);
  vec3 base = texture2D(map, vUv).rgb * tint;
  if (isSun > 0.5) { float limb = pow(max(dot(N, V), 0.0), 0.45); gl_FragColor = vec4(base * (0.55 + 0.9 * limb) * 3.0, 1.0); return; }
  float nl = dot(N, L);
  float lit = smoothstep(-0.06, 0.18, nl) * max(nl, 0.0) + smoothstep(-0.08, 0.05, nl) * 0.06 + 0.028; // + starlight / planetshine so night sides read
  vec3 col = base * lit * sunK;
  if (hasClouds > 0.5) {
    float c = texture2D(clouds, vUv + vec2(cloudRot, 0.0)).a;
    col = mix(col, vec3(1.0) * lit * sunK, c * 0.85);
    base = mix(base, vec3(1.0), c * 0.6);
  }
  if (hasNight > 0.5) {
    float dark = 1.0 - smoothstep(-0.12, 0.08, nl);
    vec3 lights = texture2D(night, vUv).rgb;
    col += pow(lights, vec3(1.6)) * vec3(1.0, 0.82, 0.55) * dark * 1.4;
  }
  float rim = pow(1.0 - max(dot(N, V), 0.0), 2.5);
  col += atmo * rim * smoothstep(-0.25, 0.35, nl) * sunK;
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,sb=`
#include <common>
#include <logdepthbuf_pars_fragment>
uniform vec3 sunPos, atmo; uniform float sunK;
varying vec3 vN; varying vec3 vP; varying vec2 vUv;
void main() {
  #include <logdepthbuf_fragment>
  vec3 N = normalize(vN), L = normalize(sunPos - vP), V = normalize(cameraPosition - vP);
  float f = pow(max(0.0, 1.0 - abs(dot(N, V))), 4.0) * 1.6;
  float day = smoothstep(-0.35, 0.3, dot(N, L));
  gl_FragColor = vec4(atmo * f * day * sunK, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,ob=`
#include <common>
#include <logdepthbuf_pars_vertex>
varying vec3 vL; varying vec3 vP;
void main() {
  vL = position;
  vec4 wp = modelMatrix * vec4(position, 1.0); vP = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
  #include <logdepthbuf_vertex>
}`,ab=`
#include <common>
#include <logdepthbuf_pars_fragment>
uniform sampler2D map; uniform float inner, outer, sunK; uniform vec3 sunPos, center; uniform float pr;
varying vec3 vL; varying vec3 vP;
void main() {
  #include <logdepthbuf_fragment>
  float r = length(vL.xy);
  float t = (r - inner) / (outer - inner);
  if (t < 0.0 || t > 1.0) discard;
  vec4 c = texture2D(map, vec2(t, 0.5));
  // planet shadow on the rings
  vec3 L = normalize(sunPos - vP), oc = vP - center;
  float b = dot(oc, L), cc = dot(oc, oc) - pr * pr, sh = (b < 0.0 && b * b - cc > 0.0) ? 0.08 : 1.0;
  gl_FragColor = vec4(c.rgb * sunK * sh, c.a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,cb=`
attribute float bright; attribute vec3 tint;
uniform float px;
varying vec3 vC; varying float vB;
void main() {
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  vB = bright; vC = tint;
  gl_PointSize = clamp(1.6 + 2.6 * sqrt(bright), 1.2, 16.0) * px;
  if (bright < 0.004) gl_PointSize = 0.0;
}`,lb=`
varying vec3 vC; varying float vB;
void main() {
  vec2 d = gl_PointCoord - 0.5; float r2 = dot(d, d) * 4.0;
  float core = exp(-r2 * 9.0), halo = exp(-r2 * 2.2) * 0.25;
  float a = (core + halo * min(vB, 4.0) * 0.4) * min(vB, 2.5);
  gl_FragColor = vec4(vC * a, 1.0);
}`;function v0(n){let e=vn((n+.4)/2.4,0,1),t=[[0,[.62,.72,1]],[.18,[.8,.86,1]],[.32,[1,.98,.96]],[.5,[1,.9,.72]],[.75,[1,.74,.5]],[1,[1,.56,.38]]];for(let i=0;i<t.length-1;i++)if(e<=t[i+1][0]){let r=(e-t[i][0])/(t[i+1][0]-t[i][0]);return di(t[i][1],t[i+1][1],r)}return t[t.length-1][1]}async function y0(n,e,t){let i=new Kc({canvas:n,antialias:!0,logarithmicDepthBuffer:!0,powerPreference:"high-performance"});i.setPixelRatio(Math.min(devicePixelRatio||1,2)),i.toneMapping=$u,i.toneMappingExposure=1.05,i.autoClear=!1;let r=new jr,s=new jr,o=new In(62,1,.3,1e17),a=new In(62,1,.1,100),c=new Io(i);r.environment=c.fromScene(new xl,.04).texture,r.environmentIntensity=.22;let l=new Fo(16774374,2.6),h=new ll(8952251,.05);r.add(l,l.target,h),l.layers.enable(1),h.layers.enable(1);let u=t.n+1,f=new Float32Array(u*3),d=new Float32Array(u),m=new Float32Array(u*3);for(let D=0;D<t.n;D++)m.set(v0(t.ci[D]),D*3);m.set(v0(.65),t.n*3);let x=new wn;x.setAttribute("position",new Jt(f,3).setUsage(rr)),x.setAttribute("bright",new Jt(d,1).setUsage(rr)),x.setAttribute("tint",new Jt(m,3));let g=new Fn({vertexShader:cb,fragmentShader:lb,uniforms:{px:{value:i.getPixelRatio()}},blending:ir,depthWrite:!1,depthTest:!1,transparent:!0}),p=new Os(x,g);p.frustumCulled=!1,s.add(p);let y=Math.min(3e3,t.n),w=new Float32Array(y*6),_=new Float32Array(y*6),R=new wn;R.setAttribute("position",new Jt(w,3).setUsage(rr)),R.setAttribute("color",new Jt(_,3).setUsage(rr));let A=new Ns(R,new Us({vertexColors:!0,blending:ir,transparent:!0,depthWrite:!1,depthTest:!1}));A.frustumCulled=!1,s.add(A);let E=null;function U(D,ce,Te){let Ie=D[0],ke=D[1],pt=D[2],Et=t.pc,vt=t.abs;for(let mt=0;mt<t.n;mt++){let Kn=Et[mt*3]-Ie,Tn=Et[mt*3+1]-ke,Xt=Et[mt*3+2]-pt,_n=Math.sqrt(Kn*Kn+Tn*Tn+Xt*Xt)||1e-9;f[mt*3]=Kn/_n*50,f[mt*3+1]=Tn/_n*50,f[mt*3+2]=Xt/_n*50;let Pn=vt[mt]+5*Math.log10(Math.max(_n,1e-7))-5;d[mt]=Math.min(8,Math.pow(10,-.4*(Pn-1.2)))}let tn=Math.hypot(Ie,ke,pt)||1e-12,je=t.n;f[je*3]=-Ie/tn*50,f[je*3+1]=-ke/tn*50,f[je*3+2]=-pt/tn*50,d[je]=tn*0x6da012f95c9e88<3e3*149597870700?0:Math.min(8,Math.pow(10,-.4*(4.83+5*Math.log10(tn)-5-1.2))),x.attributes.position.needsUpdate=!0,x.attributes.bright.needsUpdate=!0;let _t=ce[0],zn=ce[1],Hn=ce[2];for(let mt=0;mt<y;mt++){let Kn=Et[mt*3]-_t,Tn=Et[mt*3+1]-zn,Xt=Et[mt*3+2]-Hn,_n=Math.sqrt(Kn*Kn+Tn*Tn+Xt*Xt)||1e-9;w[mt*6]=f[mt*3],w[mt*6+1]=f[mt*3+1],w[mt*6+2]=f[mt*3+2],w[mt*6+3]=Kn/_n*50,w[mt*6+4]=Tn/_n*50,w[mt*6+5]=Xt/_n*50;let Pn=Math.min(1,d[mt]*.8)*Te;for(let H=0;H<3;H++)_[mt*6+H]=m[mt*3+H]*Pn,_[mt*6+3+H]=0}R.attributes.position.needsUpdate=!0,R.attributes.color.needsUpdate=!0}let S=new Uo,M=D=>{let ce=S.load(D);return ce.colorSpace=xn,ce.anisotropy=8,ce},O=new Lo(new Uint8Array([0,0,0,0]),1,1);O.needsUpdate=!0;let L=new sl(1,128,64),P={earth:[.3,.55,1],venus:[.9,.8,.5],mars:[.75,.45,.3],titan:[.9,.6,.25],jupiter:[.6,.55,.5],saturn:[.6,.55,.45],uranus:[.4,.75,.85],neptune:[.3,.45,1]},k={earth:[.35,.6,1],venus:[.9,.8,.55],mars:[.8,.55,.4],titan:[.9,.65,.3]},B={earth:"textures/earth-day.jpg",moon:"textures/moon.jpg",mars:"textures/mars.jpg"},V=new Map;for(let D of lr){let ce={map:{value:D.star?null:O},night:{value:O},clouds:{value:O},hasNight:{value:0},hasClouds:{value:0},cloudRot:{value:0},sunK:{value:1},isSun:{value:D.star?1:0},sunPos:{value:new K},atmo:{value:new K(...P[D.id]||[0,0,0]).multiplyScalar(.6)},tint:{value:new K(1,1,1)}};if(D.star){let pt=document.createElement("canvas");pt.width=pt.height=2;let Et=pt.getContext("2d");Et.fillStyle="#fff2d8",Et.fillRect(0,0,2,2),ce.map.value=new Fs(pt)}let Te=new Fn({vertexShader:x0,fragmentShader:rb,uniforms:ce}),Ie=new Ft(L,Te);Ie.matrixAutoUpdate=!1,Ie.visible=!1,r.add(Ie);let ke={b:D,mesh:Ie,mat:Te,loaded:!1,halo:null,ring:null};if(k[D.id]){let pt=new Fn({vertexShader:x0,fragmentShader:sb,uniforms:{sunPos:ce.sunPos,atmo:{value:new K(...k[D.id])},sunK:ce.sunK},side:$n,blending:ir,transparent:!0,depthWrite:!1});ke.halo=new Ft(L,pt),ke.halo.matrixAutoUpdate=!1,ke.halo.visible=!1,r.add(ke.halo)}if(D.rings){let[pt,Et]=D.rings,vt=new Fn({vertexShader:ob,fragmentShader:ab,side:hi,transparent:!0,depthWrite:!1,uniforms:{map:{value:null},inner:{value:pt},outer:{value:Et},sunK:ce.sunK,sunPos:ce.sunPos,center:{value:new K},pr:{value:D.r}}});ke.ring=new Ft(new rl(pt,Et,256,1),vt),ke.ring.matrixAutoUpdate=!1,ke.ring.visible=!1,r.add(ke.ring)}D.star&&(ke.glow=new Zc(new Sa({map:ib(),blending:ir,depthWrite:!1,depthTest:!0,transparent:!0})),r.add(ke.glow)),V.set(D.id,ke)}function ee(D){if(D.loaded||D.b.star)return;D.loaded=!0;let ce=D.mat.uniforms,Te=D.b.id;if(B[Te]?ce.map.value=M(B[Te]):ce.map.value=tb(Te),Te==="earth"){ce.night.value=M("textures/earth-night.jpg"),ce.hasNight.value=1;let Ie=S.load("textures/clouds.png");ce.clouds.value=Ie,ce.hasClouds.value=1}D.ring&&(D.ring.material.uniforms.map.value=nb(Te))}let W=lr.length,oe=new Float32Array(W*3),N=new Float32Array(W*3),z=new Float32Array(W),ie=new wn;ie.setAttribute("position",new Jt(oe,3).setUsage(rr)),ie.setAttribute("color",new Jt(N,3).setUsage(rr)),ie.setAttribute("size",new Jt(z,1).setUsage(rr));let Me=new Fn({vertexShader:`#include <common>
#include <logdepthbuf_pars_vertex>
attribute float size; attribute vec3 color; varying vec3 vC; uniform float px; void main(){ vC = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_PointSize = size * px; 
#include <logdepthbuf_vertex>
}`,fragmentShader:`#include <common>
#include <logdepthbuf_pars_fragment>
varying vec3 vC; void main(){ 
#include <logdepthbuf_fragment>
 vec2 d = gl_PointCoord - 0.5; float a = exp(-dot(d,d)*14.0); gl_FragColor = vec4(vC * a, 1.0); }`,uniforms:{px:{value:i.getPixelRatio()}},blending:ir,transparent:!0,depthWrite:!1}),G=new Os(ie,Me);G.frustumCulled=!1,r.add(G);let ae=new Pi;ae.matrixAutoUpdate=!1,r.add(ae);try{let D=await new ml().loadAsync("models/jet.glb");for(let ce of["gearN","gearL","gearR"]){let Te=D.scene.getObjectByName(ce);Te&&(Te.visible=!1)}D.scene.traverse(ce=>{ce.isMesh&&(ce.frustumCulled=!1,ce.material&&ce.material.name==="meshy"&&(ce.material.emissiveIntensity=2.4))}),ae.add(D.scene),D.scene.traverse(ce=>ce.layers.set(1))}catch(D){console.warn("jet model",D)}let ue=new Fn({uniforms:{k:{value:0},warm:{value:0}},transparent:!0,depthWrite:!1,blending:ir,side:hi,vertexShader:`#include <common>
#include <logdepthbuf_pars_vertex>
varying float vT; varying vec3 vN; varying vec3 vV; void main(){ vT = uv.y; vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv;
#include <logdepthbuf_vertex>
}`,fragmentShader:`#include <common>
#include <logdepthbuf_pars_fragment>
uniform float k, warm; varying float vT; varying vec3 vN; varying vec3 vV; void main(){
#include <logdepthbuf_fragment>
 float edge = pow(abs(dot(vN, vV)), 1.5); float a = pow(vT, 1.6) * edge * k; vec3 c = mix(vec3(0.45,0.62,1.0), vec3(0.85,0.95,1.0), pow(vT,4.0)); c = mix(c, vec3(1.0,0.7,0.4), warm); gl_FragColor = vec4(c * a * 1.6, 1.0); }`}),ve=[];for(let D of[1,-1]){let ce=new il(.4,.08,1,24,1,!0);ce.translate(0,-.5,0),ce.rotateX(Math.PI/2);let Te=new Ft(ce,ue);Te.position.set(D*2,.89,-7.5),ve.push(Te),ae.add(Te),Te.layers.set(1)}let Z=700,le=700,pe=new Float32Array(Z*3);for(let D=0;D<Z*3;D++)pe[D]=(Math.random()-.5)*le;let ge=new Float32Array(Z*6),Le=new Float32Array(Z*6),Ae=new wn;Ae.setAttribute("position",new Jt(ge,3).setUsage(rr)),Ae.setAttribute("color",new Jt(Le,3).setUsage(rr));let q=new Ns(Ae,new Fn({vertexShader:`#include <common>
#include <logdepthbuf_pars_vertex>
attribute vec3 color; varying vec3 vC; void main(){ vC = color; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0);
#include <logdepthbuf_vertex>
}`,fragmentShader:`#include <common>
#include <logdepthbuf_pars_fragment>
varying vec3 vC; void main(){
#include <logdepthbuf_fragment>
 gl_FragColor = vec4(vC, 1.0); }`,blending:ir,transparent:!0,depthWrite:!1}));q.frustumCulled=!1,r.add(q);let st=new Map;function qe(D,ce,Te,Ie){let ke=st.get(D);return ke||(ke=document.createElement("div"),ke.className="slabel",ke.innerHTML="<b></b><span></span>",e.appendChild(ke),st.set(D,ke)),ke.dataset.used="1",ke._t!==ce&&(ke.firstChild.textContent=ce,ke._t=ce),ke._s!==Te&&(ke.lastChild.textContent=Te,ke._s=Te),ke.className="slabel"+(Ie?" "+Ie:""),ke}let re="chase",X=0,J=0,Ce=!1,C={yaw:0,pitch:0,held:!1,idle:0},T=new On,j=new On,xe=new On,we=new yt,me=!1,We=62,Ue=0,De=D=>new K(D[0],D[1],D[2]),Fe=D=>D>=.1*94607e11?`${(D/94607e11).toFixed(D>94607e12?0:2)} \uAD11\uB144`:D>=.01*149597870700?`${(D/149597870700).toFixed(D>10*149597870700?1:2)} AU`:D>=1e7?`${Math.round(D/1e3).toLocaleString("en-US")} km`:`${(D/1e3).toFixed(D>1e5?0:1)} km`,Ne=new Qi(2,2,{type:ks,depthBuffer:!0}),Ye=new Ft(new Co(2,2),new Fn({uniforms:{tex:{value:Ne.texture},c:{value:new xt(.5,.5)},R:{value:.2},k:{value:0},t:{value:0},asp:{value:1},pt:{value:-1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
      uniform sampler2D tex; uniform vec2 c; uniform float R, k, t, asp, pt; varying vec2 vUv;
      // one travelling shock ring: a signed lens profile centred on radius rr
      float ring(float r, float rr, float w) { float y = (r - rr) / w; return exp(-y * y) * y; }
      void main() {
        vec2 d = vUv - c; d.x *= asp;
        float r = length(d); vec2 n = r > 1e-5 ? d / r : vec2(0.0);
        // a thick refracting shell around the craft, wobbling slowly
        float wob = 0.85 + 0.15 * sin(atan(d.y, d.x) * 5.0 + t * 2.2) * sin(atan(d.y, d.x) * 3.0 - t * 1.3);
        float x = (r - R) / (R * 0.5);
        float shell = exp(-x * x) * wob;
        float core = smoothstep(R, 0.0, r);
        float disp = shell * 0.42 * R - core * 0.22 * r * (1.0 - r / R);
        // shock rings rolling outward from the bubble across the whole view
        for (int i = 0; i < 3; i++) {
          float ph = fract(t * 0.42 + float(i) / 3.0);
          float rr = R * 1.1 + ph * 1.25;
          disp += ring(r, rr, 0.03 + 0.05 * ph) * 0.055 * (1.0 - ph) * (1.0 - ph);
        }
        disp *= k;
        // warp exit: one big ring sweeping out past the screen edge
        if (pt >= 0.0) disp += ring(r, R + pt * 1.9, 0.05 + pt * 0.1) * 0.12 * max(0.0, 1.0 - pt);
        vec2 o = n * disp; o.x /= asp;
        vec3 col;
        col.r = texture2D(tex, vUv - o * 1.1).r;
        col.g = texture2D(tex, vUv - o).g;
        col.b = texture2D(tex, vUv - o * 0.9).b;
        col += vec3(0.35, 0.45, 1.0) * shell * k * 0.03; // faint rim of light where the shell bends it most
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,depthTest:!1,depthWrite:!1,toneMapped:!0}));Ye.frustumCulled=!1;let it=new jr;it.add(Ye);let ot=new Zr(-1,1,1,-1,0,1),Xe=0,ft=0,ct=-1;function Wt(){let D=n.clientWidth||innerWidth,ce=n.clientHeight||innerHeight;(n.width!==Math.round(D*i.getPixelRatio())||n.height!==Math.round(ce*i.getPixelRatio()))&&i.setSize(D,ce,!1),o.aspect=a.aspect=D/ce}function Q(D,ce,Te,Ie={}){Wt();let ke=D.p,pt=D.warp.state==="on"||D.warp.state==="drop",Et=pt?vn(Math.log10(Math.max(1,D.warp.speed/3e5))/3,.15,1):D.warp.state==="charge"?vn(D.warp.t/2.2,0,1)*.15:0;X+=(Et-X)*(1-Math.exp(-Te/(Et>X?.35:.6))),X<.002&&Et===0&&(X=0);let vt=X,tn=vn(X/.15,0,1);J+=((pt?D.warp.speed*.12/0x6da012f95c9e88:0)-J)*(1-Math.exp(-Te/.3));let je=D.f,_t=D.u,zn=eb(_t,je);we.set(zn[0],_t[0],je[0],0,zn[1],_t[1],je[1],0,zn[2],_t[2],je[2],0,0,0,0,1),ae.matrix.copy(we),ae.matrixWorldNeedsUpdate=!0;let Hn=new On().setFromRotationMatrix(we),mt=D.landed||D.crashT>0||pt?0:D.thr;ue.uniforms.k.value=mt>.01?.35+mt*.9:0;for(let Pe of ve)Pe.scale.set(1+mt*.4,1+mt*.4,2+mt*22),Pe.visible=mt>.01;if(ae.visible=re!=="cockpit"&&D.crashT<=0,!C.held&&(C.idle+=Te,C.idle>.8)){let Pe=Math.min(1,Te*3);C.yaw-=C.yaw*Pe,C.pitch-=C.pitch*Pe}let Kn=new On().setFromEuler(new Di(C.pitch,C.yaw,0,"YXZ")),Xt=Hn.clone().multiply(new On().setFromAxisAngle(new K(0,1,0),Math.PI)).clone().multiply(Kn);if(me||(T.copy(Xt),me=!0),T.slerp(Xt,re==="cockpit"?1:1-Math.exp(-Te*7)),o.quaternion.copy(T),re==="cockpit"){let Pe=Xn.eye;o.position.set(je[0]*Pe[0]+_t[0]*Pe[2],je[1]*Pe[0]+_t[1]*Pe[2],je[2]*Pe[0]+_t[2]*Pe[2]),o.near=.05}else{let Pe=new On().setFromAxisAngle(new K(1,0,0),-Math.atan2(3.5999999999999996,52));j.copy(T).multiply(Pe),o.quaternion.copy(j);let ze=new K(0,5.1,30).applyQuaternion(T);o.position.copy(ze),o.near=.3}Ue=Math.max(0,Ue-Te*1.5),Ue>0&&o.position.add(new K((Math.random()-.5)*Ue,(Math.random()-.5)*Ue,0).applyQuaternion(T));let _n=Math.hypot(D.vrel?D.vrel[0]:0,D.vrel?D.vrel[1]:0,D.vrel?D.vrel[2]:0),Pn=(re==="cockpit"?68:58)+Math.min(10,Math.max(0,Math.log10(Math.max(1,_n/100))*6))+vt*18,H=Math.max(.2,o.aspect||1),se=H>1?2*Math.atan(Math.tan(Pn*Math.PI/360)/H)*180/Math.PI:Pn;Ce||(We=se,Ce=!0),We+=(se-We)*Math.min(1,Te*3),o.fov=a.fov=We,o.updateProjectionMatrix(),a.updateProjectionMatrix(),a.quaternion.copy(o.quaternion),o.updateMatrixWorld(),a.updateMatrixWorld();let de=[ke[0]/0x6da012f95c9e88,ke[1]/0x6da012f95c9e88,ke[2]/0x6da012f95c9e88];if(!E||Math.hypot(de[0]-E[0],de[1]-E[1],de[2]-E[2])>2e-5||vt>0){let Pe=J;U(de,[de[0]-je[0]*Pe,de[1]-je[1]*Pe,de[2]-je[2]*Pe],vt),E=de}A.visible=vt>.005;let _e=vl(ce.sun.p,ke),v=Ia(_e),I=vn((149597870700/Math.max(v,1e6))**2,.02,4)**.5*1;l.position.set(_e[0]/v*1e3,_e[1]/v*1e3,_e[2]/v*1e3),l.intensity=2.8*vn((149597870700/v)**2,.04,6)**.5;let $=Math.tan(o.fov*Math.PI/360),Y=n.clientHeight||innerHeight;e.querySelectorAll(".slabel").forEach(Pe=>{Pe.dataset.used=""});let F=n.clientWidth||innerWidth,ne=(Pe,ze,tt,Lt,It)=>{let Qt=new K(ze[0],ze[1],ze[2]).project(o);if(Qt.z>1||Qt.z<-1)return;let bt=(Qt.x*.5+.5)*F,gn=(-Qt.y*.5+.5)*Y;if(bt<-40||gn<-40||bt>F+40||gn>Y+40)return;let Mi=qe(Pe,tt,Lt,It);Mi.style.transform=`translate(${bt.toFixed(1)}px,${gn.toFixed(1)}px)`},he=0,Re=Ie.target;for(let Pe of lr){let ze=V.get(Pe.id),tt=vl(ce[Pe.id].p,ke),Lt=Ia(tt)||1,It=Pe.r/Lt/$*(Y/2),Qt=It>.6;if(ze.mesh.visible=Qt,Qt){It>6&&ee(ze);let Dt=qi(Pe.id,D.t),Gn=Pe.r,En=[Dt[0],Dt[3],Dt[6],Dt[1],Dt[4],Dt[7],Dt[2],Dt[5],Dt[8]];ze.mesh.matrix.set(En[0]*Gn,En[2]*Gn,-En[1]*Gn,tt[0],En[3]*Gn,En[5]*Gn,-En[4]*Gn,tt[1],En[6]*Gn,En[8]*Gn,-En[7]*Gn,tt[2],0,0,0,1),ze.mesh.matrixWorldNeedsUpdate=!0;let Vo=ze.mat.uniforms;if(Vo.sunPos.value.set(_e[0],_e[1],_e[2]),Vo.sunK.value=Pe.star?1:vn((149597870700/Math.max(Ia(vl(ce[Pe.id].p,ce.sun.p)),1e6))**2,.03,6)**.45*1.15,Pe.id==="earth"&&(Vo.cloudRot.value=D.t/86400*.004%1),ze.halo){let Go=Gn*(Pe.id==="earth"?1.025:Pe.id==="titan"?1.08:1.03);ze.halo.matrix.copy(ze.mesh.matrix).multiply(new yt().makeScale(Go/Gn,Go/Gn,Go/Gn)),ze.halo.matrixWorldNeedsUpdate=!0,ze.halo.visible=!0}ze.ring&&(ze.ring.matrix.set(En[0],En[1],En[2],tt[0],En[3],En[4],En[5],tt[1],En[6],En[7],En[8],tt[2],0,0,0,1),ze.ring.matrixWorldNeedsUpdate=!0,ze.ring.visible=!0,ze.ring.material.uniforms.center.value.set(tt[0],tt[1],tt[2]))}else if(ze.halo&&(ze.halo.visible=!1),ze.ring&&(ze.ring.visible=It*(Pe.rings?Pe.rings[1]/Pe.r:1)>1.5&&(ee(ze),!0)),ze.ring&&ze.ring.visible){let Dt=qi(Pe.id,D.t);ze.ring.matrix.set(Dt[0],Dt[3],Dt[6],tt[0],Dt[1],Dt[4],Dt[7],tt[1],Dt[2],Dt[5],Dt[8],tt[2],0,0,0,1),ze.ring.matrixWorldNeedsUpdate=!0,ze.ring.material.uniforms.center.value.set(tt[0],tt[1],tt[2])}if(ze.glow){let Dt=Math.max(Pe.r*9,Lt*.09*vn(60*149597870700/Lt,.05,1));ze.glow.position.set(tt[0],tt[1],tt[2]),ze.glow.scale.set(Dt,Dt,1),ze.glow.material.opacity=vn(300*149597870700/Lt,0,1)}let bt=Pe.parent&&Lt>(Pe.orbit?Math.abs(Pe.orbit[0]):1e9)*60,gn=Pe.star?0:Qt?vn(3-It,0,3):bt?0:Pe.parent?2.2:3.2,Mi=vn(40*149597870700*(Pe.parent?.05:1)/Lt,0,1);oe[he*3]=tt[0],oe[he*3+1]=tt[1],oe[he*3+2]=tt[2],N.set(Pe.color.map(Dt=>Dt*Mi*1.2),he*3),z[he]=gn,he++;let An=Re&&Re.kind==="body"&&Re.id===Pe.id,ri=D.refId===Pe.id;(An||ri||!Pe.parent&&Lt<200*149597870700||Pe.parent&&!bt&&Lt<3e9)&&!(ri&&It>Y*.4)&&ne(Pe.id,tt,Pe.name,Fe(Math.max(0,Lt-Pe.r)),An?"tgt":ri?"ref":Pe.parent?"moon":"")}if(ie.attributes.position.needsUpdate=!0,ie.attributes.color.needsUpdate=!0,ie.attributes.size.needsUpdate=!0,Re&&Re.kind==="star"){let Pe=Re.i,ze=[t.pc[Pe*3]*0x6da012f95c9e88-ke[0],t.pc[Pe*3+1]*0x6da012f95c9e88-ke[1],t.pc[Pe*3+2]*0x6da012f95c9e88-ke[2]],tt=Ia(ze),Lt=[ze[0]/tt*1e15,ze[1]/tt*1e15,ze[2]/tt*1e15];ne("star",Lt,Re.name,Fe(tt),"tgt")}for(let[Pe,ze]of st)ze.style.display=ze.dataset.used?"":"none";let Be=ce[D.refId],Ze=vl(D.v,Be.v),ye=Ia(Ze),Ve=Math.min(1400,22*Math.log10(1+ye)**2),ht=Ve+(2600*Math.max(.4,vt)-Ve)*tn,dt=tn>.5||ye<=.01?je:[Ze[0]/ye,Ze[1]/ye,Ze[2]/ye],Tt=ht*Te,un=Math.max(.6,ht*(.05+.02*tn)),Mt=vn(Ve/900,0,.35)*(1-tn)+.75*tn;for(let Pe=0;Pe<Z;Pe++){for(let Qt=0;Qt<3;Qt++){let bt=pe[Pe*3+Qt]-dt[Qt]*Tt;bt<-le/2?bt+=le:bt>le/2&&(bt-=le),pe[Pe*3+Qt]=bt}let ze=pe[Pe*3],tt=pe[Pe*3+1],Lt=pe[Pe*3+2];ge[Pe*6]=ze,ge[Pe*6+1]=tt,ge[Pe*6+2]=Lt,ge[Pe*6+3]=ze+dt[0]*un,ge[Pe*6+4]=tt+dt[1]*un,ge[Pe*6+5]=Lt+dt[2]*un;let It=vn(1-Math.hypot(ze,tt,Lt)/(le/2),0,1)*Mt;Le[Pe*6]=.55*It,Le[Pe*6+1]=.7*It,Le[Pe*6+2]=1*It,Le[Pe*6+3]=Le[Pe*6+4]=Le[Pe*6+5]=0}Ae.attributes.position.needsUpdate=!0,Ae.attributes.color.needsUpdate=!0,q.visible=Mt>.01;let Je=D.warp.state==="charge"?vn(D.warp.t/2.2,0,1)*.7:pt?D.warp.state==="drop"?.4:1:0;if(Xe+=(Je-Xe)*(1-Math.exp(-Te*4)),ft+=Te,ct>=0&&(ct+=Te),ct>1.2&&(ct=-1),(Xe>.01||ct>=0)&&ae.visible&&re!=="cockpit"){let Pe=i.domElement.width,ze=i.domElement.height;(Ne.width!==Pe||Ne.height!==ze)&&Ne.setSize(Pe,ze),o.layers.set(0),i.setRenderTarget(Ne),i.clear(),i.render(s,a),i.clearDepth(),i.render(r,o),i.setRenderTarget(null);let tt=new K(0,0,0).project(o),Lt=new K(...zn.map(Qt=>Qt*13)).project(o),It=Ye.material.uniforms;It.c.value.set(tt.x*.5+.5,tt.y*.5+.5),It.asp.value=o.aspect,It.R.value=vn(Math.hypot((Lt.x-tt.x)*.5*o.aspect,(Lt.y-tt.y)*.5)*1.6,.12,.34),It.k.value=Xe,It.t.value=ft,It.pt.value=ct,i.clear(),i.render(it,ot),o.layers.set(1),i.clearDepth(),i.render(r,o),o.layers.set(0);return}i.clear(),i.render(s,a),i.clearDepth(),o.layers.enableAll(),i.render(r,o),o.layers.set(0)}function He(D){let ce=new K(D[0]*1e6,D[1]*1e6,D[2]*1e6).add(o.position).project(o);return{x:(ce.x*.5+.5)*(n.clientWidth||innerWidth),y:(-ce.y*.5+.5)*(n.clientHeight||innerHeight),behind:ce.z>1}}return{render:Q,project:He,fmtDist:Fe,camBasis(){let D=o.quaternion,ce=new K(1,0,0).applyQuaternion(D),Te=new K(0,1,0).applyQuaternion(D),Ie=new K(0,0,-1).applyQuaternion(D);return{rightWC:ce,upWC:Te,directionWC:Ie,frustum:{fovy:o.fov*Math.PI/180}}},setView(D){re=D,me=!1},lookBy(D,ce,Te){C.yaw=vn(C.yaw-D,-Math.PI,Math.PI),C.pitch=vn(C.pitch-ce,-1.3,1.3),C.held=Te,(Te||D||ce)&&(C.idle=0)},shake(D){Ue=Math.max(Ue,D)},exitPulse(){Ue=Math.max(Ue,.7),Xe=1,ct=0,We-=9},reset(){me=!1,Ce=!1,E=null,X=0,J=0},dispose(){i.dispose()}}}var Ho=()=>{let n=be.keys&&be.keys.overdrive&&be.keys.overdrive[0];return n?jo(n):"R"},hb=()=>{let n=be.keys&&be.keys.autopilot&&be.keys.autopilot[0];return n?jo(n):"Y"},Oe=n=>document.getElementById(n),ci=180/Math.PI,is=Math.PI/180,ub=["\uBD81","\uBD81\uB3D9","\uB3D9","\uB0A8\uB3D9","\uB0A8","\uB0A8\uC11C","\uC11C","\uBD81\uC11C"];function fb(n,e){let t=null,i=1/0;for(let[l,h,u]of Sl){let f=h/ci,d=e-u/ci,m=Math.sin(f)*Math.sin(n)+Math.cos(f)*Math.cos(n)*Math.cos(d),x=Math.acos(Math.max(-1,Math.min(1,m)))*6371;x<i&&(i=x,t=[l,f,d])}if(!t||i>400)return"";if(i<3)return`${t[0]} \uC0C1\uACF5`;let[r,s,o]=t,a=Math.atan2(Math.sin(o)*Math.cos(n),Math.cos(s)*Math.sin(n)-Math.sin(s)*Math.cos(n)*Math.cos(o)),c=ub[Math.round((a*ci+360)%360/45)%8];return`${r} ${c}\uCABD ${i<20?i.toFixed(1):Math.round(i)} km`}var Ff=[...Oa.filter(n=>n.orbit),...["moon","mars"].flatMap(n=>Mn[n].sites.map(e=>({id:`${n}-${e.id}`,planet:n,name:e.name,lat:e.lat,lon:e.lon,alt:0,agl:1500,heading:90,hover:!0,sub:`${Mn[n].name} \xB7 1,500 m \uC0C1\uACF5`})))];Ff.splice(1,0,{id:"deep-saturn",name:"\uD1A0\uC131 \uACE0\uB9AC \uC606",deep:"saturn",dist:26e7,sub:"\uC2EC\uC6B0\uC8FC \xB7 \uD1A0\uC131\uAE4C\uC9C0 26\uB9CC km",bg:"radial-gradient(circle at 40% 45%,#f3e2b8 0 16%,transparent 17%),linear-gradient(160deg,#1b1a2c,#05060c)"},{id:"deep-jupiter",name:"\uBAA9\uC131\uACFC \uC704\uC131\uB4E4",deep:"jupiter",dist:14e8,sub:"\uC2EC\uC6B0\uC8FC \xB7 \uBAA9\uC131\uAE4C\uC9C0 140\uB9CC km",bg:"radial-gradient(circle at 55% 50%,#d9b48c 0 15%,transparent 16%),linear-gradient(160deg,#1a1622,#05060c)"});var _l=Oa.filter(n=>!n.orbit),db=_l.filter(n=>n.group==="city"),pb=_l.filter(n=>n.group!=="city"),Pa=[..._l,...Ff],kf={imagery:"esri",tod:"sunset",quality:"mid",sens:1,invert:!1,mouse:!0,cooldown:!0,sound:!0,gpws:!0,callouts:!0,hud:"fighter",view:"chase",camLevel:!1,freeLook:!0,map:!0,preset:"seoul",photoreal:!1,googleKey:"",osm3d:!0,touchUi:!0,voice:"real"},be={...kf};try{Object.assign(be,JSON.parse(localStorage.getItem(bl.storageKey)||"{}"))}catch{}os.some(n=>n.id===be.imagery)||(be.imagery=kf.imagery);be.v!==2&&(be.v=2,be.imagery==="s2"&&(be.imagery="esri"));Pa.some(n=>n.id===be.preset)||(be.preset=kf.preset);be.voiceV2||(be.voice="modern",be.voiceV2=!0);be.voiceV3||(be.voice="real",be.voiceV3=!0);(!be.keys||typeof be.keys!="object"||be.keysV!==2)&&(be.keys=Ka(),be.keysV=2);for(let[n,,e]of fs)Array.isArray(be.keys[n])||(be.keys[n]=[...e]);var Fi=()=>{try{localStorage.setItem(bl.storageKey,JSON.stringify(be))}catch{}},M0,b0=0;function nt(n,e=2200){let t=performance.now();if(e<4e3&&t<b0)return;e>=4e3&&(b0=t+e*.8);let i=Oe("toast");i.textContent=n,i.classList.add("on"),clearTimeout(M0),M0=setTimeout(()=>i.classList.remove("on"),e)}var S0=(n,e,t=12)=>{let i=Math.floor((e+180)/360*2**t),r=n*Math.PI/180,s=Math.floor((1-Math.log(Math.tan(r)+1/Math.cos(r))/Math.PI)/2*2**t);return li.local.replace("{z}",t).replace("{x}",i).replace("{y}",s)},mb=n=>!n.planet||n.planet==="earth"?S0(n.lat,n.lon,n.orbit?5:12):$a(n.planet,n.lat,n.lon,5),gb=n=>!n.planet||n.planet==="earth"?S0(n.lat,n.lon,3):$a(n.planet,n.lat,n.lon,3);async function xb(){if(!window.Cesium){Oe("bootMsg").textContent="3D \uC5D4\uC9C4\uC744 \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC0C8\uB85C\uACE0\uCE68\uD574 \uC8FC\uC138\uC694.";return}op(H=>{Oe("sw").textContent=H},H=>{Oe("appVer").textContent=`\uBC84\uC804 ${H}`}),await Promise.all([gd(),bd()]),Zd().catch(H=>console.warn("places",H));let n=rp();n.setVoice(be.voice),n.setEnabled(be.sound);let e=sp(Oe("warp")),t=Pa.find(H=>H.id===be.preset)||Pa[0],i=null,r=Ha(),s=!1,o=!1,a=!1,c=!1,l=null,h=0,u=[],f=null,d=null;async function m(H){if(!f||f.pid!=="earth")return;let se=be.photoreal?be.googleKey.trim():"";if(be.photoreal&&!se){H&&nt("Google Maps API \uD0A4\uB97C \uBA3C\uC800 \uB123\uC5B4 \uC8FC\uC138\uC694"),Oe("sPhoto").checked=be.photoreal=!1,Fi();return}let de=await f.setPhotoreal(se);!de.ok&&de.reason!=="stale"?(nt(de.reason,3600),de.code==="denied"&&(be.photoreal=!1,Oe("sPhoto").checked=!1,Fi())):H&&se&&nt("Google 3D \uB3C4\uC2DC\uB97C \uCF30\uC5B4\uC694")}async function x(H){if(f&&f.pid===H)return f;if(d&&d.pid===H)return d.p;let se=(async()=>{f&&(f.destroy(),f=null);let de=await Wd(Oe("globe"),Oe("credits"),H);return f=de,de.setImagery(be.imagery),de.setQuality(be.quality,0,0),de.setView(be.view),de.setCamLevel(be.camLevel),de.setBuildings(be.osm3d),de.scene.preUpdate.addEventListener(Pn),H==="earth"&&m(!1),document.body.dataset.planet=H,de})();d={pid:H,p:se};try{return await se}finally{d&&d.p===se&&(d=null)}}let g=Xd(be,{pause:()=>{a?J():s&&V(!o)},toggleMouse:()=>{be.mouse=!be.mouse,Fi(),nt(be.mouse?"\uB9C8\uC6B0\uC2A4 \uC870\uC885 \uCF1C\uC9D0":"\uB9C8\uC6B0\uC2A4 \uC870\uC885 \uAEBC\uC9D0"),Oe("sMouse").checked=be.mouse},fullscreen:()=>{let H=document;(H.fullscreenElement?H.exitFullscreen():H.documentElement.requestFullscreen()).catch(()=>{})},touchMode:H=>{document.body.classList.toggle("touch",H),B()},playing:()=>s&&!o&&!a,leaveSpace:()=>{s&&!a&&We()},view:()=>{p(be.view==="chase"?"cockpit":"chase"),nt(be.view==="cockpit"?"\uC870\uC885\uC11D \uC2DC\uC810":"3\uC778\uCE6D \uC2DC\uC810",1200)},map:()=>{be.map=!be.map,Fi(),Oe("sMap").checked=be.map,B()},target:()=>{s&&(a?J():ge())}});function p(H){be.view=H,Fi(),f&&f.setView(H),z&&z.setView(H),y&&y()}let y=null;function w(H){H.innerHTML="";for(let[se,de]of fs){let Ee=document.createElement("span");for(let v=0;v<2;v++){let I=be.keys[se][v];if(v===1&&!I&&!be.keys[se][0])continue;let $=document.createElement("kbd");$.className="rebind",$.tabIndex=0,$.setAttribute("role","button"),$.textContent=I?jo(I):"+",$.setAttribute("aria-label",`${de}: ${I?jo(I):"\uC5C6\uC74C"} \xB7 \uB20C\uB7EC\uC11C \uBC14\uAFB8\uAE30`);let Y=F=>{F.preventDefault(),F.stopPropagation(),document.querySelectorAll("kbd.rebind.wait").forEach(ne=>ne.classList.remove("wait")),$.classList.add("wait"),$.textContent="\u2026",g.captureKey(ne=>{if(ne!=="Escape"){if(ne==="Delete"||ne==="Backspace")be.keys[se][v]=void 0;else{for(let[Re]of fs)be.keys[Re]=be.keys[Re].map(Be=>Be===ne?void 0:Be);be.keys[se][v]=ne}be.keys[se]=be.keys[se].filter(Boolean),Fi();let he=fs.find(([Re])=>Re!==se&&!be.keys[Re].length);he&&ne!=="Delete"&&ne!=="Backspace"&&nt(`'${he[1]}'\uC5D0 \uD0A4\uAC00 \uC5C6\uC5B4\uC84C\uC5B4\uC694`,2600)}_()})};$.addEventListener("click",Y),$.addEventListener("keydown",F=>{F.code==="Enter"&&!$.classList.contains("wait")&&Y(F)}),Ee.appendChild($)}let _e=document.createElement("span");_e.textContent=de,H.append(Ee,_e)}}function _(){w(Oe("helpKeys")),w(Oe("keyList"))}for(let H of["keysReset","keysReset2"])Oe(H).addEventListener("click",()=>{be.keys=Ka(),Fi(),_(),nt("\uC870\uC791\uD0A4\uB97C \uAE30\uBCF8\uAC12\uC73C\uB85C \uB3CC\uB838\uC5B4\uC694")});_();let R=tp(),A=$d(Oe("map"),Oe("mapScale"));function E(H,se){H.innerHTML=se.map(de=>`<button class="card press" data-id="${de.id}"><b></b><span></span></button>`).join(""),[...H.children].forEach((de,Ee)=>{let _e=se[Ee];if(de.querySelector("b").textContent=_e.name,de.querySelector("span").textContent=_e.sub||(_e.orbit?"\uACE0\uB3C4 400 km \uADA4\uB3C4":_e.airborne===!1?"\uD65C\uC8FC\uB85C\uC5D0\uC11C \uC774\uB959":`${_e.alt.toLocaleString()} m \uC0C1\uACF5`),_e.bg){de.style.background=_e.bg,de.setAttribute("aria-label",_e.name),de.addEventListener("click",()=>{be.preset=_e.id,Fi(),U(),O()});return}let v=new Image;v.onload=()=>{de.style.backgroundImage=`url("${v.src}")`},v.onerror=()=>{de.style.backgroundImage=`url("${gb(_e)}")`},v.src=mb(_e),de.setAttribute("aria-label",_e.name),de.addEventListener("click",()=>{be.preset=_e.id,Fi(),U(),O()})})}E(Oe("presetsCity"),db),E(Oe("presets"),pb),E(Oe("presetsSpace"),Ff);function U(){for(let H of[...Oe("presetsCity").children,...Oe("presets").children,...Oe("presetsSpace").children]){let se=H.dataset.id===be.preset;H.classList.toggle("sel",se),H.setAttribute("aria-pressed",se)}}let S=H=>H.airborne===!1?{...H,airborne:!0,alt:0,agl:450}:H,M=0;async function O(){let H=++M;t=Pa.find(Ee=>Ee.id===be.preset)||Pa[0];let se=t.planet||"earth";if(We(),!f||f.pid!==se){Oe("goBtn").disabled=!0,Oe("goBtn").textContent=`${Mn[se].name} \uBD88\uB7EC\uC624\uB294 \uC911\u2026`;try{await x(se)}catch(Ee){console.error(Ee),nt(`${Mn[se].name}\uB97C \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC5B4\uC694`)}if(Oe("goBtn").disabled=!1,Oe("goBtn").textContent="\uCD9C\uACA9",H!==M||!f)return}let de=t.deep?Oa.find(Ee=>Ee.orbit):t;i=Jf(s?de:S(de),Vi,se),r=Ha(),f.weapons&&f.weapons.reset&&f.weapons.reset(),u.length=0,h=0,l=null,R.on&&ps(R),f.resetCamera(),f.setTime(be.tod,i.lon,i.lat),f.resetPuffs(i.lon,i.lat)}U();let L=(H,se,de,Ee)=>{let _e=Oe(H);_e.setAttribute("role","group"),_e.innerHTML=de.map(()=>'<button type="button"></button>').join("");let v=()=>[..._e.children].forEach((I,$)=>I.setAttribute("aria-pressed",String(de[$][0]===be[se])));[..._e.children].forEach((I,$)=>{I.textContent=de[$][1],I.addEventListener("click",()=>{be[se]=de[$][0],Fi(),v(),Ee&&Ee()})}),v()};L("sImg","imagery",os.map(H=>[H.id,H.name]),()=>f&&f.setImagery(be.imagery));let P=()=>{Oe("hud").classList.toggle("fighter",be.hud==="fighter"),document.body.classList.toggle("fhud",be.hud==="fighter")};L("sHud","hud",[["fighter","\uC804\uD22C\uAE30"],["glass","\uAC04\uB2E8"]],P),P(),L("sView","view",[["chase","3\uC778\uCE6D"],["cockpit","\uC870\uC885\uC11D"]],()=>p(be.view)),y=()=>[...Oe("sView").children].forEach((H,se)=>H.setAttribute("aria-pressed",String(["chase","cockpit"][se]===be.view))),L("sVoice","voice",[["real","\uC2E4\uC81C \uB179\uC74C"],["modern","\uC5EC\uC131"],["classic","\uB0A8\uC131"]],()=>{n.setVoice(be.voice),be.sound&&setTimeout(()=>n.say(["pullUp"],!0),400)}),L("sTod","tod",[["sunset","\uB178\uC744"],["day","\uB0AE"],["night","\uBC24"],["real","\uC2E4\uC81C"]],()=>f&&i&&f.setTime(be.tod,i.lon,i.lat)),L("sQ","quality",[["low","\uC808\uC57D"],["mid","\uBCF4\uD1B5"],["high","\uCD5C\uACE0"]],()=>f&&i&&f.setQuality(be.quality,i.lon,i.lat));let k=(H,se,de="value",Ee)=>{let _e=Oe(H);_e[de]=be[se],_e.addEventListener(de==="checked"?"change":"input",()=>{be[se]=de==="checked"?_e.checked:_e.type==="range"?parseFloat(_e.value):_e.value,Fi(),Ee&&Ee()})};k("sSens","sens"),k("sInv","invert","checked"),k("sMouse","mouse","checked"),k("sCool","cooldown","checked",()=>{i&&!be.cooldown&&(i.od.cd=0)}),k("sSound","sound","checked",()=>n.setEnabled(be.sound)),k("sGpws","gpws","checked",()=>{be.gpws||n.stopVoice()}),k("sCall","callouts","checked"),k("sLook","freeLook","checked"),k("sLevel","camLevel","checked",()=>f&&f.setCamLevel(be.camLevel)),k("sMap","map","checked",()=>B()),k("sTouchUi","touchUi","checked",()=>B()),k("sPhoto","photoreal","checked",()=>m(!0)),k("sOsm","osm3d","checked",()=>f&&f.setBuildings(be.osm3d)),k("sKey","googleKey"),Oe("sKey").addEventListener("change",()=>{be.photoreal&&m(!0)}),Oe("keyHelp").href=Vf.keyHelp,Oe("creditList").textContent=[li.credit,Fa.credit,...os.filter(H=>H.credit&&H.credit!==li.credit).map(H=>H.credit),as.credit,bi.credit,Mn.moon.imagery.credit,Mn.mars.imagery.credit,"Google 3D \uB3C4\uC2DC: Google (\uB0B4 \uD0A4\uB85C \uCF30\uC744 \uB54C)","3D \uC5D4\uC9C4: CesiumJS (Apache 2.0)"].join(" \xB7 ");function B(){let H=g.isTouch(),se=s&&!o&&!a;Oe("touch").classList.toggle("hide",!H||!se||be.touchUi===!1),Oe("bPause").classList.toggle("hide",!se),Oe("helpKeys").classList.toggle("hide",H),Oe("helpTouch").classList.toggle("hide",!H),Oe("hud").classList.toggle("hide",!s),Oe("mapBox").classList.toggle("hide",!be.map),document.body.style.cursor=se&&be.mouse&&!H?"crosshair":""}function V(H){o=H,o&&(n.shaker(!1),n.stopVoice()),o?document.pointerLockElement&&document.exitPointerLock&&document.exitPointerLock():g.lock(),Oe("menu").classList.toggle("hide",!o),o&&He(),g.flush(),B()}Oe("bPause").addEventListener("click",()=>V(!0)),Oe("resume").addEventListener("click",()=>V(!1)),Oe("leaveSpaceBtn").addEventListener("click",()=>{V(!1),We()}),Oe("resumeX").addEventListener("click",()=>V(!1)),Oe("menu").addEventListener("click",H=>{H.target===Oe("menu")&&V(!1)}),Oe("toStart").addEventListener("click",()=>{V(!1),s=!1,We(),n.stopVoice(),document.pointerLockElement&&document.exitPointerLock(),Oe("aim").classList.add("hide"),Oe("start").classList.remove("hide"),O(),B()}),Oe("goBtn").addEventListener("click",async()=>{n.start(),s=!0,g.lock(),await O(),Oe("start").classList.add("hide"),B();let H=t.airborne===!1?"\uC2A4\uB85C\uD2C0\uC744 \uC62C\uB9AC\uACE0 250 km/h\uC5D0\uC11C \uAE30\uC218\uB97C \uB4DC\uC138\uC694":t.orbit?`\uADA4\uB3C4 \uBE44\uD589 \uC911 \xB7 ${Ho()}\uB85C \uCD08\uAD11\uC18D \uBAA9\uC801\uC9C0 \uACE0\uB974\uAE30`:t.planet&&t.planet!=="earth"?`${t.name} \xB7 VTOL \uBE44\uD589 \xB7 S\uB85C \uB0B4\uB824\uAC00 \uCC29\uB959`:t.name;if(t.deep){me(t);return}nt(H,3200),be.mouse&&!g.isTouch()&&!be.mouseTip&&(be.mouseTip=!0,Fi(),setTimeout(()=>nt("\uB9C8\uC6B0\uC2A4\uB97C \uBC00\uBA74 \uAE30\uC6B8\uACE0, \uBA48\uCD94\uBA74 \uC218\uD3C9\uC73C\uB85C \uB3CC\uC544\uC640\uC694 \xB7 M\uC73C\uB85C \uB044\uAE30",4200),3400))});let ee=matchMedia("(display-mode: standalone)").matches||navigator.standalone,W=/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;ee||(Oe("installHint").textContent=W?'\uC544\uC774\uD328\uB4DC: Safari \uACF5\uC720 \uBC84\uD2BC \u2192 "\uD648 \uD654\uBA74\uC5D0 \uCD94\uAC00"\uB97C \uB204\uB974\uBA74 \uC624\uD504\uB77C\uC778 \uC571\uC73C\uB85C \uC124\uCE58\uB3FC\uC694.':"\uB178\uD2B8\uBD81: \uC8FC\uC18C\uCC3D\uC758 \uC124\uCE58 \uBC84\uD2BC(\uB610\uB294 \uBA54\uB274 \u2192 \uC571 \uC124\uCE58)\uC73C\uB85C \uC624\uD504\uB77C\uC778 \uC571\uC73C\uB85C \uC124\uCE58\uD560 \uC218 \uC788\uC5B4\uC694.");let oe=null,N=null,z=null,ie=!1,Me=!1,G=!1,ae=0,ue=null,ve=H=>{let se=oe&&oe.names[H];return se?nc[se.name]||se.name:`\uBCC4 ${H}`};function Z(){if(ie&&N)return{p:N.p,t:N.t};let H=le();return{p:Zl(i.pid,H,i.P.rotation,i.p,i.v,i.f,i.u).p,t:H}}function le(){return((f?f.Cesium.JulianDate.toDate(f.widget.clock.currentTime).getTime():Date.now())-ec)/1e3}let pe=H=>H>=.1*9460730472580800?`${(H/9460730472580800).toFixed(H>10*9460730472580800?1:2)} \uAD11\uB144`:H>=.01*149597870700?`${(H/149597870700).toFixed(H>10*149597870700?1:2)} AU`:`${Ie(H/1e3)} km`;async function ge(){if(a)return;try{oe=oe||await jl()}catch{nt("\uBCC4 \uBAA9\uB85D\uC744 \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC5B4\uC694")}a=!0,Oe("ftlSheet").querySelector("h1").textContent="\uBAA9\uD45C \uACE0\uB974\uAE30",Oe("ftlNote").textContent=`\uBAA9\uD45C\uB97C \uACE0\uB978 \uB4A4 Y\uB85C \uAE30\uC218\uB97C \uB9DE\uCD94\uACE0 ${Ho()}\uB85C \uC6CC\uD504\uD558\uC138\uC694. \uBAA9\uD45C\uC5D0 \uB2FF\uC73C\uBA74 \uC6CC\uD504\uAC00 \uC800\uC808\uB85C \uD480\uB824\uC694. \uB2E4\uB978 \uCC9C\uCCB4\uB85C \uACE7\uC7A5 \uB0A0\uC544\uB4E4\uBA74 \uBD80\uB52A\uD600\uC694.`;let H=!ie&&i.pid==="earth"&&!sr(i);Oe("findBox").classList.toggle("hide",!H),H&&(Oe("ftlSheet").querySelector("h1").textContent="\uBAA9\uC801\uC9C0 \xB7 \uBAA9\uD45C",Oe("ftlNote").textContent="\uC9C0\uAD6C\uC758 \uC7A5\uC18C\uB97C \uCC3E\uC544 \uBAA9\uC801\uC9C0\uB85C \uC815\uD558\uAC70\uB098 \uBC14\uB85C \uC774\uB3D9\uD558\uC138\uC694. \uC544\uB798\uB294 \uC6B0\uC8FC\uB85C \uC62C\uB77C\uAC00 \uC6CC\uD504\uD560 \uCC9C\uCCB4\uC608\uC694.",Oe("findNote").textContent=i.target?`\uC9C0\uAE08 \uBAA9\uC801\uC9C0: ${i.target.name} \xB7 ${ke(ls(i).dist)}`:"");let se=Z(),de=_s(se.t),Ee=ie?N.target:ue,_e=Oe("ftlList");_e.innerHTML="";let v=(I,$,Y,F)=>{let ne=document.createElement("button");ne.className="dest press",ne.innerHTML='<i class="dot"></i><div><b></b><span></span></div>',ne.querySelector(".dot").style.background=F,ne.querySelector("b").textContent=$,ne.querySelector("span").textContent=Y,I&&Ee&&I.kind===Ee.kind&&(I.kind==="body"?I.id===Ee.id:I.i===Ee.i)&&ne.setAttribute("aria-current","true"),ne.addEventListener("click",()=>I==="earthClear"?re(null):Ce(I)),_e.appendChild(ne)};H&&i.target&&v("earthClear","\uBAA9\uC801\uC9C0 \uD574\uC81C",`\uC9C0\uAE08: ${i.target.name}`,"rgba(255,255,255,.2)"),Ee&&v(null,"\uBAA9\uD45C \uD574\uC81C",`\uC9C0\uAE08: ${Ee.name}`,"rgba(255,255,255,.2)");for(let I of lr){if(!ie&&I.id===i.pid)continue;let $=wt.len(wt.sub(de[I.id].p,se.p))-I.r,Y=I.star?"\uD56D\uC131":I.parent?`${Xi[I.parent].name}\uC758 \uC704\uC131`:"\uD589\uC131",F=si[I.id]?" \xB7 \uC2E4\uC81C \uC9C0\uD615 \uCC29\uB959":I.star||["jupiter","saturn","uranus","neptune"].includes(I.id)?"":" \xB7 \uCC29\uB959 \uAC00\uB2A5";v({kind:"body",id:I.id,name:I.name},`${I.parent?"\u3000":""}${I.name}`,`${Y} \xB7 ${pe($)}${F}`,`rgb(${I.color.map(ne=>Math.round(ne*255)).join(",")})`)}if(oe){let I=Object.keys(oe.names).map(Number).map($=>{let Y=oe.pc[$*3]*0x6da012f95c9e88-se.p[0],F=oe.pc[$*3+1]*0x6da012f95c9e88-se.p[1],ne=oe.pc[$*3+2]*0x6da012f95c9e88-se.p[2];return{i:$,d:Math.hypot(Y,F,ne)}}).sort(($,Y)=>$.d-Y.d).slice(0,40);for(let{i:$,d:Y}of I){let F=oe.names[$],ne=oe.ci[$],he=ne<.2?"#aecbff":ne<.6?"#fff4e8":ne<1.2?"#ffd9a0":"#ffb380";v({kind:"star",i:$,name:ve($)},ve($),`\uBCC4 \xB7 ${F.spect||""} \xB7 ${pe(Y)}`,he)}}if(Oe("ftl").classList.remove("hide"),g.flush(),B(),H){let I=Oe("findQ");st(I.value),"ontouchstart"in window||I.focus({preventScroll:!0})}else _e.querySelector("button").focus({preventScroll:!0})}let Le=[..._l.map(H=>({name:H.name,sub:"\uCD9C\uBC1C\uC9C0",lat:H.lat,lon:H.lon})),...Sl.map(([H,se,de])=>({name:H,sub:"\uB3C4\uC2DC",lat:se,lon:de}))],Ae=0,q=0;function st(H){let se=Oe("findList");if(se.innerHTML="",!H.trim())return;let de=Jd(H,Le);qe(de);let Ee=++q;if(clearTimeout(Ae),!navigator.onLine){de.length||(Oe("findNote").textContent="\uC624\uD504\uB77C\uC778\uC774\uB77C \uC800\uC7A5\uB41C \uB3C4\uC2DC\xB7\uC9C0\uC5ED \uC774\uB984\uB9CC \uCC3E\uC744 \uC218 \uC788\uC5B4\uC694");return}Ae=setTimeout(async()=>{Oe("findNote").textContent="\uC628\uB77C\uC778\uC5D0\uC11C \uCC3E\uB294 \uC911\u2026";try{let _e=await Qd(H);if(Ee!==q)return;let v=(I,$)=>Math.abs(I.lat-$.lat)<.05&&Math.abs(I.lon-$.lon)<.05;qe(_e.filter(I=>!de.some($=>v($,I))),!0),Oe("findNote").textContent=de.length||_e.length?"\uD56D\uBAA9\uC744 \uB204\uB974\uBA74 \uBAA9\uC801\uC9C0\uB85C \uC815\uD574\uC694 \xB7 \uC774\uB3D9\uC744 \uB204\uB974\uBA74 \uBC14\uB85C \uADF8 \uC704\uB85C \uAC00\uC694":"\uCC3E\uC9C0 \uBABB\uD588\uC5B4\uC694. \uB2E4\uB978 \uC774\uB984\uC73C\uB85C \uCC3E\uC544 \uBCF4\uC138\uC694"}catch{Ee===q&&(Oe("findNote").textContent=de.length?"":"\uC628\uB77C\uC778 \uAC80\uC0C9\uC5D0 \uC2E4\uD328\uD588\uC5B4\uC694. \uC800\uC7A5\uB41C \uC774\uB984\uB9CC \uCC3E\uC558\uC5B4\uC694")}},650),Oe("findNote").textContent=de.length?"\uD56D\uBAA9\uC744 \uB204\uB974\uBA74 \uBAA9\uC801\uC9C0\uB85C \uC815\uD574\uC694 \xB7 \uC774\uB3D9\uC744 \uB204\uB974\uBA74 \uBC14\uB85C \uADF8 \uC704\uB85C \uAC00\uC694":""}function qe(H,se=!1){let de=Oe("findList");for(let Ee of H){let _e=document.createElement("div");_e.className="dest press",_e.setAttribute("role","button"),_e.tabIndex=0,_e.innerHTML='<i class="dot"></i><div><b></b><span></span></div><button class="go" type="button">\uC774\uB3D9</button>',_e.querySelector(".dot").style.background=se?"#5e5ce6":"#64d2ff",_e.querySelector("b").textContent=Ee.name;let v=ls({...i,target:{lon:Ee.lon*is,lat:Ee.lat*is}});_e.querySelector("span").textContent=[Ee.sub,v?ke(v.dist):""].filter(Boolean).join(" \xB7 "),_e.addEventListener("click",I=>{I.target.closest(".go")||re(Ee)}),_e.addEventListener("keydown",I=>{I.key==="Enter"&&re(Ee)}),_e.querySelector(".go").addEventListener("click",()=>X(Ee)),de.appendChild(_e)}}Oe("findQ").addEventListener("input",H=>st(H.target.value)),Oe("findQ").addEventListener("keydown",H=>{if(H.key==="Escape"&&(H.preventDefault(),J()),H.key==="Enter"){let se=Oe("findList").querySelector(".dest");se&&(H.preventDefault(),se.click())}});function re(H){if(J(),n.blip(),l=null,!H){i.target=null,R.nav=!1,nt("\uBAA9\uC801\uC9C0\uB97C \uD574\uC81C\uD588\uC5B4\uC694");return}i.target={lon:H.lon*is,lat:H.lat*is,name:H.name,earth:!0};let se=ls(i).dist;R.on?(R.nav=!0,nt(`\uBAA9\uC801\uC9C0 ${H.name} \xB7 ${ke(se)} \xB7 \uC624\uD1A0\uD30C\uC77C\uB7FF\uC774 \uC548\uB0B4\uD574\uC694`,3200)):nt(`\uBAA9\uC801\uC9C0 ${H.name} \xB7 ${ke(se)} \xB7 \uD654\uC0B4\uD45C\uB97C \uB530\uB77C\uAC00\uAC70\uB098 ${hb()}\uB85C \uC624\uD1A0\uD30C\uC77C\uB7FF \uC548\uB0B4`,3600)}function X(H){if(J(),ie||i.pid!=="earth"){nt("\uC9C0\uAD6C \uB300\uAE30\uAD8C \uC548\uC5D0\uC11C\uB9CC \uBC14\uB85C \uC774\uB3D9\uD560 \uC218 \uC788\uC5B4\uC694");return}let se=Math.max(150,Math.hypot(...i.v)),de=i.thr,Ee=i.heading,_e=i.alt-i.ground;i.lon=H.lon*is,i.lat=H.lat*is,Ba(i,f.groundAt);let v=Math.max(0,f.groundAt(i.lon,i.lat)),I=Gi(i.lon,i.lat),$=[0,1,2].map(Y=>Math.sin(Ee)*I.e[Y]+Math.cos(Ee)*I.n[Y]);i.p=Dr(i.P,i.lon,i.lat,v+Math.max(1500,Math.min(_e,6e3))),i.f=$,i.u=I.u,i.L=I.u,i.v=$.map(Y=>Y*Math.min(se,900)),i.thr=i.spool=Math.max(de,.6),i.target={lon:H.lon*is,lat:H.lat*is,name:H.name,earth:!0},l=H.name,R.on&&ps(R),f.resetCamera(),f.resetPuffs(i.lon,i.lat),f.weapons&&f.weapons.reset&&f.weapons.reset(),f.setTime(be.tod,i.lon,i.lat),n.blip(),nt(`${H.name} \uC0C1\uACF5\uC73C\uB85C \uC774\uB3D9\uD588\uC5B4\uC694 \xB7 \uC9C0\uD615\uC744 \uBD88\uB7EC\uC624\uB294 \uC911\uC774\uC5D0\uC694`,3200)}function J(){a=!1,Oe("ftl").classList.add("hide"),g.flush(),B()}Oe("ftlX").addEventListener("click",J),Oe("ftl").addEventListener("click",H=>{H.target===Oe("ftl")&&J()});function Ce(H){if(J(),ie?(N.target=H,N.align=!!H):ue=H,n.blip(),!H){nt("\uBAA9\uD45C\uB97C \uD574\uC81C\uD588\uC5B4\uC694");return}nt(ie?`\uBAA9\uD45C ${H.name} \xB7 \uAE30\uC218\uB97C \uB9DE\uCD94\uB294 \uC911 \xB7 ${Ho()}\uB85C \uC6CC\uD504`:`\uBAA9\uD45C ${H.name} \xB7 \uC6B0\uC8FC\uB85C \uC62C\uB77C\uAC00 ${Ho()}\uB85C \uC6CC\uD504\uD558\uC138\uC694`,3200)}async function C(){oe=oe||await jl(),z||(z=await y0(Oe("space"),Oe("slabels"),oe),z.setView(be.view))}let T=0;function j(H){clearTimeout(T),document.body.classList.toggle("space",H),Oe("slabels").classList.toggle("hide",!H),Oe("spaceHud").classList.toggle("hide",!H),Oe("leaveSpaceBtn").hidden=!H;let se=Oe("space"),de=matchMedia("(prefers-reduced-motion: reduce)").matches?200:650;se.style.transitionDuration=de+"ms",H?(se.classList.remove("hide"),se.style.opacity="0",se.offsetWidth,se.style.opacity="1",T=setTimeout(()=>{Oe("globe").style.visibility="hidden",f&&(f.widget.useDefaultRenderLoop=!1)},de+30)):(Oe("globe").style.visibility="",f&&(f.widget.useDefaultRenderLoop=!0),se.style.opacity="0",T=setTimeout(()=>se.classList.add("hide"),de+30))}function xe(H,se){N=mp({...H,target:H.target||ue}),ie=!0,R.on&&ps(R),j(!0),z.reset(),se&&(N.warp.state="charge",N.warp.t=0,N.target&&(N.align=!0),n.ftlCharge(),nt("\uC6CC\uD504 \uB4DC\uB77C\uC774\uBE0C \uCDA9\uC804\u2026",1800)),_t=performance.now(),requestAnimationFrame(Wt),B()}async function we(H){if(ie||Me||!si[i.pid]||i.crashT>0)return;Me=!0;try{await C()}catch(de){console.error(de),nt("\uC6B0\uC8FC \uD654\uBA74\uC744 \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC5B4\uC694"),Me=!1;return}if(Me=!1,ie||!s)return;let se=le();xe({...Zl(i.pid,se,i.P.rotation,i.p,i.v,i.f,i.u),t:se,thr:Math.min(1,i.thr),fa:i.fa},H),H||nt(`${i.P.name} \uC911\uB825\uAD8C \uBC16\uC73C\uB85C \xB7 \uC6B0\uC8FC \uBE44\uD589 \xB7 T\uB85C \uBAA9\uD45C \uACE0\uB974\uAE30`,3200)}async function me(H){try{await C()}catch(he){console.error(he),nt("\uC6B0\uC8FC \uD654\uBA74\uC744 \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC5B4\uC694");return}let se=(Date.now()-ec)/1e3,de=_s(se),Ee=de[H.deep],_e=wt.norm(wt.sub(de.sun.p,Ee.p)),v=.75,I=wt.norm([_e[0]*Math.cos(v)-_e[1]*Math.sin(v),_e[0]*Math.sin(v)+_e[1]*Math.cos(v),.12]),$=wt.madd(Ee.p,I,H.dist),Y=wt.norm(wt.sub(Ee.p,$)),F=wt.norm(wt.madd([0,0,1],Y,-Y[2])),ne={kind:"body",id:H.deep,name:Ee.b.name};xe({t:se,p:$,v:Ee.v.slice(),f:Y,u:F,thr:0,fa:!0,target:ne},!1),nt(`${Ee.b.name} \xB7 T\uB85C \uBAA9\uD45C \uACE0\uB974\uAE30 \xB7 ${Ho()}\uB85C \uC6CC\uD504`,3600)}function We(){if(!ie||!N){nt("\uC6B0\uC8FC\uC5D0 \uC788\uC744 \uB54C\uB9CC \uC4F8 \uC218 \uC788\uC5B4\uC694",1600);return}G=!1;let H=_s(N.t),se=null;for(let v of Object.keys(si)){let I=H[v];if(!I)continue;let $=wt.len(wt.sub(N.p,I.p))-I.b.r;(!se||$<se.alt)&&(se={id:v,B:I,alt:$})}if(!se)return;let{id:de,B:Ee}=se,_e=si[de];if(se.alt>_e.down*.9||N.warp.state!=="idle"){let v=wt.norm(wt.sub(N.p,Ee.p));N.p=wt.madd(Ee.p,v,Ee.b.r+Math.min(se.alt,_e.down*.8));let I=wt.sub(N.f,wt.mul(v,wt.dot(N.f,v)));wt.len(I)<.001&&(I=wt.cross(v,[0,0,1])),N.f=wt.norm(I),N.u=v,N.v=wt.madd(Ee.v,N.f,1500),N.warp.state="idle",N.warp.speed=0}be.sound&&n.warpExit(),Ue(de,`${Mn[de].name} \uC2E4\uC81C \uC9C0\uD615\uC73C\uB85C \uC804\uD658`)}async function Ue(H,se){if(G&&performance.now()-ae<12e3)return;G=!0,ae=performance.now();let de=ae;try{await Promise.race([x(H),new Promise((I,$)=>setTimeout(()=>$(new Error("world load timed out")),12e3))])}catch(I){console.error(I),ae===de&&(G=!1,nt(`${Mn[H].name} \uC9C0\uD615\uC744 \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC5B4\uC694 \xB7 K\uB85C \uB2E4\uC2DC \uC2DC\uB3C4`));return}if(ae!==de||(G=!1,!ie||!N))return;let Ee=Mn[H],_e=up(H,N.t,Ee.rotation,N.p,N.v,N.f,N.u);ue=N.target&&!(N.target.kind==="body"&&N.target.id===H)?N.target:null;let v=N.t;i=Qf(Vi,H,{..._e,thr:N.thr,fa:N.fa}),r=Ha(),ie=!1,N=null,j(!1),be.tod==="real"&&(f.widget.clock.currentTime=f.Cesium.JulianDate.fromDate(new Date(ec+v*1e3))),f.resetCamera(),f.setTime(be.tod,i.lon,i.lat),_t=performance.now(),B(),nt(se||`${Ee.name} \uC811\uADFC \xB7 \uACE0\uB3C4 ${ke(i.alt)} \xB7 \uC2E4\uC81C \uC9C0\uD615\uC73C\uB85C \uC804\uD658`,se?4200:3200)}let De={};for(let H of["sV","sVU","sVS","sA","sAU","sAS","sAltL","sSpdL","sThrArc","sThrTxt","sThrL","threat","sOverlay"])De[H]=Oe(H);De.hud=Oe("spaceHud");let Fe=De.sOverlay.getContext("2d");function Ne(H){let se=[[1e16,"\uACBD"],[1e12,"\uC870"],[1e8,"\uC5B5"],[1e4,"\uB9CC"]];for(let[de,Ee]of se)if(H>=de){let _e=H/de;return(_e>=1e3?Ie(_e):_e>=100?_e.toFixed(0):_e>=10?_e.toFixed(1):_e.toFixed(2))+Ee}return Ie(H)}function Ye(H){return H>=.05*9460730472580800?[(H/9460730472580800).toFixed(H>=10*9460730472580800?0:2),"\uAD11\uB144/s"]:H>=299792458*.5?[H/299792458>=100?Ie(H/299792458):(H/299792458).toFixed(1),"c"]:H>=1e4?[Ie(H/1e3),"km/s"]:[Ie(H),"m/s"]}function it(H){let se=pe(Math.max(0,H)),de=se.lastIndexOf(" ");return[se.slice(0,de),se.slice(de+1)]}let ot=0;function Xe(H){if((ot+=H)<.05&&H>0)return;ot=0;let se=N.warp,de=se.state==="on"||se.state==="drop",Ee=Xi[N.refId],_e=N.speed/299792458,[v,I]=de?[_e>=100?Ie(_e):_e>=10?_e.toFixed(1):_e>=1?_e.toFixed(2):_e.toFixed(3),"c"]:Ye(N.speed);De.sV.textContent=v,De.sVU.textContent=I,De.sSpdL.textContent=de?"Warp":"Speed",De.sVS.textContent=de?`\uC2DC\uC18D ${Ne(N.speed*3.6)} km${se.state==="drop"?" \xB7 \uC6CC\uD504 \uD574\uC81C \uC911":""}`:`${Ee.name} \uAE30\uC900`;let $=N.tgt;if($){let[he,Re]=it($.dist);De.sAltL.textContent=$.name,De.sA.textContent=he,De.sAU.textContent=Re;let Ze=wt.dot($.dir,de?N.f:N.vrel)>0&&N.speed>1?$.dist/N.speed:null;De.sAS.textContent=`${Ee.name} \uACE0\uB3C4 ${pe(N.alt)}`+(Ze&&Ze<86400*3?` \xB7 \uB3C4\uCC29 ${Ze<60?`${Ze.toFixed(0)}\uCD08`:Ze<3600?`${Math.round(Ze/60)}\uBD84`:`${(Ze/3600).toFixed(1)}\uC2DC\uAC04`}`:"")}else{let[he,Re]=it(N.alt);De.sAltL.textContent=`${Ee.name} \uACE0\uB3C4`,De.sA.textContent=he,De.sAU.textContent=Re;let Be=N.near;De.sAS.textContent=Be&&Be.kind==="star"?`\uAC00\uC7A5 \uAC00\uAE4C\uC6B4 \uBCC4 ${ve(Be.i)} ${pe(Be.d)}`:"T\uB85C \uBAA9\uD45C \uACE0\uB974\uAE30"}let Y=se.state==="charge"?Math.min(1,se.t/gi.charge):de?Math.max(.02,Math.min(1,Math.log10(Math.max(_e,.001)/.001)/7)):N.thr;De.sThrArc.setAttribute("stroke-dasharray",`${Math.round(Y*100)} 100`),De.sThrTxt.textContent=se.state==="charge"?"\xB7\xB7\xB7":Math.round(N.thr*100),De.sThrL.textContent=se.state==="charge"?N.align&&N.tgt&&N.alignErr>.01?"ALIGN":"CHARGE":de?"WARP":"THR",De.hud.classList.toggle("warp",de||se.state==="charge");let F=N.crashT>0?"CRASH":N.landed?"LANDED":se.state==="charge"?"WARP CHARGE":se.state==="on"?"WARP":se.state==="drop"?"WARP EXIT":"SPACE";Te(D.mode,F,F==="CRASH"?"bad":F.startsWith("WARP")?"od":"good"),Te(D.eng,de?"WARP DRIVE":N.thr<.02?"FUSION IDLE":"FUSION",de?"scr":"fus"),D.heat.classList.add("hide"),D.cd.classList.add("hide"),Te(D.faChip,N.brake?"RCS BRAKE":N.fa?"FA ON":"FA OFF",N.brake?"warn":N.fa?"good":"warn"),D.faChip.classList.remove("hide"),D.apChip.classList.toggle("hide",!N.align),N.align&&(D.apChip.lastElementChild.textContent=$?`\uC815\uB82C \u2192 ${$.name}`:"\uC815\uB82C \u2192 \uC9C4\uD589 \uBC29\uD5A5");let ne=N.threat;De.threat.classList.toggle("hide",!ne||ne.target||ne.tti>6),ne&&!ne.target&&Te(De.threat,`\uCDA9\uB3CC \uACBD\uACE0 \xB7 ${ne.name} ${ne.tti.toFixed(1)}\uCD08`,"bad"),D.hud.classList.toggle("warp",de),D.bODt.textContent=se.state==="on"?"EXIT":"WARP",D.bOD.classList.toggle("ready",se.state==="idle"&&!N.landed)}function ft(H){let se=s&&!o&&!a&&be.hud==="fighter"&&N.crashT<=0,de=N.lastSnap,Ee=de&&de[N.refId];if(!Ee)return;let _e=wt.norm(wt.sub(N.p,Ee.p)),v=Ei(qi(N.refId,N.t),[0,0,1]),I=wt.cross(v,_e);wt.len(I)<1e-6&&(I=wt.cross([1,0,0],_e)),I=wt.norm(I);let $=wt.cross(_e,I),Y=N.warp,F=Y.state==="on"||Y.state==="drop",ne=wt.cross(N.f,N.u),he=Xi[N.refId],Re=N.speed/299792458,Be={v:F?wt.mul(N.f,N.speed):N.vrel,f:N.f,u:N.u,roll:Math.atan2(-wt.dot(ne,_e),wt.dot(N.u,_e)),onGround:!!N.landed,kmh:N.speed*3.6,vInertial:N.speed,rho:0,mach:0,gload:0,hover:!0,aoa:0,stall:!1,thr:N.thr,alt:N.alt,agl:N.alt,F:{gearHeight:0},vs:F?0:wt.dot(N.vrel,_e),gearPos:0,heading:Math.atan2(wt.dot(N.f,I),wt.dot(N.f,$))},Ze="#b4b6ff",ye="#ff453a",Ve=[];if(Y.state==="charge")Ve.push([N.align&&N.tgt&&N.alignErr>.01?"WARP \xB7 ALIGN":`WARP CHARGE ${Math.round(Math.min(1,Y.t/gi.charge)*100)}%`,Ze]);else if(F){let Mt=Re>=100?Ie(Re):Re>=10?Re.toFixed(1):Re>=1?Re.toFixed(2):Re.toFixed(3);Ve.push([`WARP ${Mt}c${Y.state==="drop"?" \xB7 EXIT":""}`,Ze]),Ve.push([`\uC2DC\uC18D ${Ne(N.speed*3.6)} km`,Ze])}else Ve.push([`SPACE \xB7 ${he.name} \uACE0\uB3C4 ${pe(N.alt)}`]);let ht=N.tgt;if(ht){let Je=wt.dot(ht.dir,F?N.f:N.vrel)>0&&N.speed>1?ht.dist/N.speed:null;Ve.push([`TGT ${ht.name} ${pe(ht.dist)}`+(Je&&Je<86400*3?` \xB7 \uB3C4\uCC29 ${Je<60?`${Je.toFixed(0)}\uCD08`:Je<3600?`${Math.round(Je/60)}\uBD84`:`${(Je/3600).toFixed(1)}\uC2DC\uAC04`}`:"")])}else N.near&&N.near.kind==="star"&&Ve.push([`\uAC00\uC7A5 \uAC00\uAE4C\uC6B4 \uBCC4 ${ve(N.near.i)} ${pe(N.near.d)}`]);let dt=N.threat;dt&&!dt.target&&dt.tti<6&&Ve.push([`\uCDA9\uB3CC \uACBD\uACE0 \xB7 ${dt.name} ${dt.tti.toFixed(1)}\uCD08`,ye]);let[Tt,un]=Ye(N.speed);Tn.draw(Be,z.camBasis(),{show:se,warp:F,space:!0,frame:{u:_e,n:$},extra:Ve,dt:H,spdText:F&&Re>=.01?`${Re>=10?Math.round(Re).toLocaleString("en-US"):Re.toFixed(2)}c`:`${Tt} ${un}`,altText:pe(N.alt),headingY:innerHeight-64})}function ct(){let H=De.sOverlay,se=Math.min(devicePixelRatio||1,2),de=H.clientWidth,Ee=H.clientHeight;if((H.width!==Math.round(de*se)||H.height!==Math.round(Ee*se))&&(H.width=Math.round(de*se),H.height=Math.round(Ee*se)),Fe.setTransform(se,0,0,se,0,0),Fe.clearRect(0,0,de,Ee),!s||o||N.crashT>0)return;Fe.lineWidth=1.6,Fe.lineCap="round";let _e="#64d2ff",v="#5ee07a",I=z.project(N.f);if(!I.behind&&be.hud!=="fighter"&&(Fe.strokeStyle="rgba(255,255,255,.75)",Fe.beginPath(),Fe.moveTo(I.x-14,I.y),Fe.lineTo(I.x-5,I.y),Fe.lineTo(I.x,I.y+5),Fe.lineTo(I.x+5,I.y),Fe.lineTo(I.x+14,I.y),Fe.stroke()),!(N.warp.state==="on"||N.warp.state==="drop")&&!N.landed&&wt.len(N.vrel)>.5){let Y=wt.norm(N.vrel);for(let[F,ne]of[[Y,!1],[wt.mul(Y,-1),!0]]){let he=z.project(F);he.behind||he.x<0||he.y<0||he.x>de||he.y>Ee||(Fe.strokeStyle=v,Fe.beginPath(),Fe.arc(he.x,he.y,8,0,Math.PI*2),Fe.stroke(),Fe.beginPath(),ne?(Fe.moveTo(he.x-6,he.y-6),Fe.lineTo(he.x+6,he.y+6),Fe.moveTo(he.x+6,he.y-6),Fe.lineTo(he.x-6,he.y+6)):(Fe.moveTo(he.x,he.y-8),Fe.lineTo(he.x,he.y-15),Fe.moveTo(he.x-8,he.y),Fe.lineTo(he.x-15,he.y),Fe.moveTo(he.x+8,he.y),Fe.lineTo(he.x+15,he.y)),Fe.stroke())}}if(N.tgt){let Y=z.project(N.tgt.dir),F=!Y.behind&&Y.x>30&&Y.y>30&&Y.x<de-30&&Y.y<Ee-30;if(Fe.strokeStyle=_e,Fe.fillStyle=_e,Fe.lineWidth=2,F){Fe.beginPath();for(let[Re,Be]of[[-1,-1],[1,-1],[1,1],[-1,1]])Fe.moveTo(Y.x+Re*16,Y.y+Be*10),Fe.lineTo(Y.x+Re*16,Y.y+Be*16),Fe.lineTo(Y.x+Re*10,Y.y+Be*16);Fe.stroke()}else{let ne=Y.x-de/2,he=Y.y-Ee/2;Y.behind&&(ne=-ne,he=-he);let Re=Math.hypot(ne,he)||1;ne/=Re,he/=Re;let Be=de/2-50,Ze=Ee/2-70,ye=1/Math.sqrt(ne*ne/(Be*Be)+he*he/(Ze*Ze)),Ve=de/2+ne*ye,ht=Ee/2+he*ye,dt=Math.atan2(he,ne);Fe.save(),Fe.translate(Ve,ht),Fe.rotate(dt),Fe.beginPath(),Fe.moveTo(12,0),Fe.lineTo(-8,-9),Fe.lineTo(-4,0),Fe.lineTo(-8,9),Fe.closePath(),Fe.fill(),Fe.restore(),Fe.font="600 12px system-ui,-apple-system,sans-serif",Fe.textAlign="center",Fe.fillText(N.tgt.name,Ve-ne*28,ht-he*28+4)}}}function Wt(){if(!ie||!N)return;requestAnimationFrame(Wt);let H=performance.now(),se=Math.min(je.dtMax,(H-_t)/1e3);_t=H,(o||a||!s)&&(se=s?0:se);let de=s&&se>0?g.read(N):{steer:0,pitch:0,thrUp:0,thrDown:0};if(se>0){let _e=vp(N,de,se,{stars:oe});for(let[v,I,$]of _e)v==="warpCharge"?(n.ftlCharge(),nt("\uC6CC\uD504 \uB4DC\uB77C\uC774\uBE0C \uCDA9\uC804\u2026",1800)):v==="warpOn"?(n.ftlJump(),z.shake(.5),be.callouts&&n.say(["warpEngaged"])):v==="warpDrop"?nt("\uC6CC\uD504 \uD574\uC81C",1200):v==="dropped"?(n.warpExit(),z.exitPulse()):v==="arrive"?(n.warpExit(),z.exitPulse(),nt(`${I} \uADA4\uB3C4 \uB3C4\uCC29 \xB7 `+($==="handoff"?"\uC2E4\uC81C \uC9C0\uD615\uC73C\uB85C \uC804\uD658\uD558\uB294 \uC911":$==="land"?"\uCC9C\uCC9C\uD788 \uB0B4\uB824\uAC00 40 m/s \uC774\uD558\uB85C \uB2FF\uC73C\uBA74 \uCC29\uB959\uD574\uC694":"\uC6CC\uD504 \uD574\uC81C"),4200)):v==="aligned"?(n.blip(),nt(`\uC815\uB82C \uC644\uB8CC \xB7 ${Ho()}\uB85C \uC6CC\uD504`,1800)):v==="crash"?(n.crash(),z.shake(2),nt("\uD30C\uAD34! "+I,3e3)):v==="land"?(n.blip(),nt(`${I.name} \uCC29\uB959 \xB7 ${Math.round(I.kmh)} km/h`,2800)):v==="takeoff"?nt("\uC774\uB959"):v==="handoff"?Ue(I,(_e.find(Y=>Y[0]==="toast")||[])[1]):v==="toast"&&nt(I,3200)}if(!ie||!N)return;let Ee=s&&!o?g.readLook():{dy:0,dp:0,held:!1};if(z.lookBy(Ee.dy,Ee.dp,Ee.held),z.render(N,N.lastSnap,se,{target:N.target}),s&&(Xe(se),ct()),ft(se),be.sound&&s){let _e=N.warp.state==="on";n.update({crashT:N.crashT,ftl:{state:"idle"},spool:N.thr,engine:"FUSION",rho:0,thrust:_e?0:N.thr*4e5,od:{warp:_e?.5:N.warp.state==="charge"?.3:0},q:0,kmh:0,hover:!1})}}let Q=null;async function He(){let H=await fd();H.quota&&(Oe("saveNote").textContent=`\uC800\uC7A5 \uACF5\uAC04 ${(H.used/1e6).toFixed(0)} MB \uC0AC\uC6A9 \uC911 (\uCD5C\uB300 \uC57D ${(H.quota/1e9).toFixed(1)} GB)`)}Oe("saveArea").addEventListener("click",async()=>{if(Q){Q.abort();return}if(i.pid!=="earth"){nt("\uB2EC\uACFC \uD654\uC131\uC740 \uCC29\uB959 \uC9C0\uC810 \uC8FC\uBCC0\uC774 \uC571\uC5D0 \uB4E4\uC5B4 \uC788\uC5B4\uC694");return}if(!navigator.onLine){nt("\uC778\uD130\uB137\uC5D0 \uC5F0\uACB0\uB418\uC5B4 \uC788\uC744 \uB54C \uC800\uC7A5\uD560 \uC218 \uC788\uC5B4\uC694");return}try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch{}let H=i.lon*ci,se=i.lat*ci,de=Bl(H,se,40,bi.bundledGlobalZoom+1,bi.downloadZoom).map(([Ee,_e,v])=>kl(Ee,_e,v));for(let[Ee,_e,v]of Bl(H,se,15,li.globalZoom+1,14))de.push(li.source.replace("{z}",Ee).replace("{x}",_e).replace("{y}",v));Q=new AbortController,Oe("saveArea").textContent="\uC800\uC7A5 \uC911\uC9C0";try{let Ee=await ud(de,(_e,v,I)=>{Oe("saveBar").style.width=`${_e/v*100}%`,Oe("saveNote").textContent=`${_e} / ${v} \uD0C0\uC77C \uC800\uC7A5${I?` (\uC2E4\uD328 ${I})`:""}`},Q.signal);nt(`\uC774 \uC9C0\uC5ED\uC744 \uC800\uC7A5\uD588\uC5B4\uC694 (${Ee.done-Ee.failed}\uAC1C \uD0C0\uC77C)`)}catch(Ee){nt(Ee.message)}Q=null,Oe("saveArea").textContent="\uC774 \uC9C0\uC5ED \uC800\uC7A5 (\uBC18\uACBD 40 km)",He()}),Oe("clearArea").addEventListener("click",async()=>{await dd(),Oe("saveBar").style.width="0",nt("\uC800\uC7A5\uD55C \uC9C0\uC5ED\uC744 \uC9C0\uC6E0\uC5B4\uC694"),He()});let D={};for(let H of["kmh","mach","gl","aoa","aoaS","thrArc","thrTxt","att","bank","hdgG","hdg","ralt","alt","mode","eng","heat","cd","gearP","vs","coord","netst","hud","thr","thrFill","bOD","bODt","bGear","bHover","plName","orbRow","ap","pe","tgtRow","tgtD","tgtN","tgtArrow","odSeq","odBar","gpwsBox","apChip","faChip","coordA","coordB"])D[H]=Oe(H);let ce=[...document.querySelectorAll("#odSeq li")],Te=(H,se,de)=>{H.lastElementChild.textContent=se,H.className="chip glass"+(de?" "+de:"")},Ie=H=>Math.round(H).toLocaleString("en-US"),ke=H=>Math.abs(H)>=1e4?`${Ie(H/1e3)} km`:`${(H/1e3).toFixed(1)} km`,pt=0,Et=0;function vt(H){if((pt+=H)<.05)return;pt=0;let se=ed(i),de=i.od,Ee=sr(i);D.kmh.textContent=Ie(Ee?i.vInertial*3.6:i.kmh),D.mach.textContent=i.rho>1e-6?i.mach.toFixed(2):"\u2014",D.gl.textContent=i.gload.toFixed(1),D.aoa.textContent=Math.round(i.aoa*ci),D.aoaS.classList.toggle("hide",Ee||i.hover||i.onGround);let _e=Math.max(i.thr,de.warp);D.thrArc.setAttribute("stroke-dasharray",`${Math.round(_e/1.2*100)} 100`),D.thrTxt.textContent=Math.round(i.thr*100),D.thrFill.style.height=i.thr/1.2*100+"%",D.thr.classList.toggle("ab",i.thr>1),D.att.setAttribute("transform",`rotate(${(-i.roll*ci).toFixed(1)}) translate(0 ${(i.pitch*ci*.6).toFixed(1)})`),D.bank.textContent=`${Math.round(i.roll*ci)}\xB0`;let v=(Math.round(i.heading*ci)%360+360)%360;D.hdgG.setAttribute("transform",`rotate(${v})`),D.hdg.textContent=`${String(v).padStart(3,"0")}\xB0`;let I=Math.max(0,i.agl-(i.onGround?Vi.gearHeight:0));D.ralt.textContent=I>99999?ke(I):Ie(I),D.alt.textContent=i.alt>99999?ke(i.alt):Ie(i.alt),Te(D.mode,se,se==="STALL"||se==="CRASH"?"bad":se==="OVERDRIVE"||se==="MODE CHANGE"||se.startsWith("FTL")?"od":se==="SUPERSONIC"||se==="HYPERSONIC"||se==="ORBIT"?"good":"");let $=i.hover?"VTOL":i.engine,Y=$==="AFTERBURNER"?"ab":$==="FUSION"||$==="VTOL"?"fus":$==="RAMJET"||$==="SCRAMJET"?"scr":"eng";Te(D.eng,i.spool<.02&&!i.hover?`${$} IDLE`:$,Y);let F=i.heatC>350||i.shield>.3;D.heat.classList.toggle("hide",!F),F&&Te(D.heat,i.shield>.3?`PLASMA SHIELD ${Ie(i.heatC)}\xB0C`:`SKIN ${Ie(i.heatC)}\xB0C`,i.heatC>1300?"bad":"warn"),D.cd.classList.toggle("hide",!(de.cd>0)),de.cd>0&&Te(D.cd,`COOLDOWN ${Math.ceil(de.cd)}s`,"warn");let ne=(!i.gear||i.gearPos<1)&&!i.onGround&&I<300&&i.kmh<520,he=i.gearPos>0&&i.gearPos<1;Te(D.gearP,he?`GEAR ${i.gear?"\u25BC":"\u25B2"} ${Math.round(i.gearPos*100)}%`:i.gear?"GEAR DOWN":"GEAR UP",ne&&!he?"bad":he?"warn":i.gear?"good":""),D.bGear.classList.toggle("on",i.gear);let Re=jf(i);if(D.odSeq.classList.add("hide"),D.bHover.classList.toggle("on",i.hover),D.vs.textContent=`${i.vs>=0?"\u2191":"\u2193"} ${Ie(Math.abs(i.vs))} m/s`,D.vs.style.color=i.vs<-Vi.landing.maxSink&&I<150?"var(--red)":"",(Et-=H)<0){Et=.5;let ht=`${Math.abs(i.lat*ci).toFixed(3)}\xB0${i.lat>=0?"N":"S"}  ${Math.abs(i.lon*ci).toFixed(3)}\xB0${i.lon>=0?"E":"W"}`,dt=i.P.id==="earth"&&i.alt<4e5?jd(i.lat,i.lon):null,Tt=dt?dt.near:i.P.id==="earth"?fb(i.lat,i.lon):"";D.coordA.textContent=dt?dt.area:"",D.coordB.textContent=Tt?`${Tt}  \xB7  ${ht}`:ht}let Be=r.alert;D.gpwsBox.classList.toggle("hide",!Be||Be.level==="info"),Be&&Be.level!=="info"&&(D.gpwsBox.textContent=Be.label,D.gpwsBox.className=`gpws ${Be.level}`),D.netst.classList.toggle("hide",Rn.online),D.apChip.classList.toggle("hide",!R.on),R.on&&(D.apChip.lastElementChild.textContent=`AP${R.nav&&i.target?` NAV \u2192 ${i.target.name}`:""}  ${Ie(R.alt)} m \xB7 ${String((Math.round(R.hdg*ci)%360+360)%360).padStart(3,"0")}\xB0 \xB7 ${Ie(R.spd)} km/h`);let Ze=i.q<50&&!i.onGround&&!i.hover;D.faChip.classList.toggle("hide",!Ze),Ze&&Te(D.faChip,i.fa?"FA ON":"FA OFF",i.fa?"good":"warn"),D.hud.classList.toggle("heat",de.heat>.3||i.heatC>1300),D.hud.classList.toggle("warp",i.ftl.state!=="idle"),D.plName.textContent=Mn[i.pid].en;let ye=i.orbit&&(i.alt>i.P.space*.5||i.orbit.pe>0);D.orbRow.classList.toggle("hide",!ye),ye&&(D.ap.textContent=i.orbit.escape?"ESC":ke(i.orbit.ap),D.pe.textContent=ke(i.orbit.pe),D.pe.style.color=i.orbit.pe<0?"var(--yellow)":"");let Ve=ls(i);D.tgtRow.classList.toggle("hide",!Ve),Ve&&(D.tgtD.textContent=ke(Ve.dist),D.tgtN.textContent=i.target.name||"",D.tgtArrow.style.transform=`rotate(${((Ve.brg-i.heading)*ci).toFixed(0)}deg)`),D.bODt.textContent=Ee?"FTL":"OVERDRIVE",D.bOD.setAttribute("aria-label",Ee?"\uCD08\uAD11\uC18D":"\uC624\uBC84\uB4DC\uB77C\uC774\uBE0C"),D.bOD.classList.toggle("ready",Ee?i.ftl.state==="idle":de.state==="idle"&&!(de.cd>0)&&i.mach>=1&&i.rho>1e-4)}function tn(){if(i.hover)return{steer:.06,pitch:0,thrSet:.25,sens:1};if(i.alt>i.P.space)return{sens:1};let H=Math.max(800,(t.agl||0)+0,(t.alt||1200)-i.ground);return{steer:.12,pitch:Math.max(-.4,Math.min(.4,(H-i.agl)/600-i.pitch*2)),thrSet:.55,sens:1}}let je={dtMax:.05},_t=performance.now(),zn=0,Hn=0,mt=()=>{let H=i.pid;if(H==="earth"){let de=Rn.online&&be.imagery==="esri",Ee=os.find(_e=>_e.id==="esri");return{mercator:!0,radius:6378137,maxZoom:de?17:14,url:(_e,v,I)=>(de?Ee.url:li.local).replace("{z}",_e).replace("{x}",v).replace("{y}",I)}}let se=Mn[H];return{mercator:!1,radius:se.radii[0],maxZoom:(Rn.online,se.imagery.maxLevel),url:(de,Ee,_e)=>Rn.online?se.imagery.url.replace("{z}",de).replace("{x}",Ee).replace("{y}",_e):$a(H,0,0,0).replace(/imagery\/.*$/,`imagery/${de}/${_e}/${Ee}.jpg`)}},Kn=Oe("aim"),Tn=ad(Oe("fhud")),Xt=null,_n=null;function Pn(){let H=performance.now(),se=Math.min(je.dtMax,(H-_t)/1e3);if(_t=H,!i||!f||ie)return;if((o||a)&&(se=0,Kn.classList.add("hide")),se>0&&i.ftl.state!=="warp"){i.noCooldown=!be.cooldown;let Ee=s?g.read(i):tn();if(Ee.apToggle)if(R.on)ps(R),n.apOff&&n.apOff(),nt("\uC624\uD1A0\uD30C\uC77C\uB7FF \uD574\uC81C",1400);else{let F=$l(i);F?nt(F):(np(R,i),n.blip(),nt(R.nav?`\uC624\uD1A0\uD30C\uC77C\uB7FF \xB7 ${i.target.name}(\uC73C)\uB85C \uC548\uB0B4`:"\uC624\uD1A0\uD30C\uC77C\uB7FF \xB7 \uACE0\uB3C4\xB7\uBC29\uD5A5\xB7\uC18D\uB3C4 \uC720\uC9C0",1800))}let _e=f.weapons,v=_e.pilot;if(Ee.fire&&s&&(v||i.crashT>0||(sr(i)?nt("\uC6B0\uC8FC\uC5D0\uC11C\uB294 \uBBF8\uC0AC\uC77C\uC744 \uC4F8 \uC218 \uC5C6\uC5B4\uC694",1600):_e.fire(i)==="busy"&&nt("\uBBF8\uC0AC\uC77C \uC7A5\uC804 \uC911\u2026",1e3))),Ee.eject&&s&&!v&&i.crashT<=0){let F=performance.now();sr(i)?nt("\uC6B0\uC8FC\uC5D0\uC11C\uB294 \uD0C8\uCD9C\uD560 \uC218 \uC5C6\uC5B4\uC694 \xB7 \uB300\uAE30\uAD8C\uC73C\uB85C \uB0B4\uB824\uAC00\uC138\uC694",2e3):F-h<1500?(h=0,_e.eject(i,f.eyePoint(i)),R.on&&ps(R),nt("\uBE44\uC0C1 \uD0C8\uCD9C!",1800)):(h=F,nt("\uBE44\uC0C1 \uD0C8\uCD9C\uD558\uB824\uBA74 \uD55C \uBC88 \uB354 \uB204\uB974\uC138\uC694",1500))}if(v&&(Ee={sens:1,thrSet:i.thr},i.crashT>0&&(i.crashT=Math.max(i.crashT,.6)),v.done)){let F=f.Cesium.Cartographic.fromCartesian(new f.Cesium.Cartesian3(...v.p));F&&(i.lon=F.longitude,i.lat=F.latitude),i.crashT=0,Ba(i,f.groundAt),_e.clearEject(),f.resetCamera&&f.resetCamera(),nt("\uC0C8 \uAE30\uCCB4\uB85C \uBCF5\uADC0\uD588\uC5B4\uC694",2e3)}for(let F of _e.takeEvents()){let ne=f.scene.camera.positionWC;if(F.type==="launch")be.sound&&n.missile();else if(F.type==="explode"){let he=Math.hypot(F.p[0]-ne.x,F.p[1]-ne.y,F.p[2]-ne.z);be.sound&&n.explode(he),f.fx.shake=Math.max(f.fx.shake,Math.min(1.2,300/(he+150))*F.big),he<2500&&(f.fx.flash=Math.max(f.fx.flash,Math.min(.5,200/(he+200))))}else if(F.type==="nuke"){let he=Math.hypot(F.p[0]-ne.x,F.p[1]-ne.y,F.p[2]-ne.z);he<9e4&&(f.fx.flash=Math.max(f.fx.flash,Math.min(1,9e3/(he+2e3)))),be.sound&&n.nukeFlash(he),u.push({p:F.p,t:0,hit:!1})}else F.type==="eject"?(be.sound&&n.eject(),f.fx.shake=Math.max(f.fx.shake,.8)):F.type==="chute"?(be.sound&&n.chute(),nt("\uB099\uD558\uC0B0 \uD3BC\uCE68",1400)):F.type==="landed"&&nt("\uCC29\uC9C0\uD588\uC5B4\uC694",1600)}for(let F=u.length-1;F>=0;F--){let ne=u[F];ne.t+=se;let he=340*ne.t+900*(1-Math.exp(-ne.t/2)),Re=Math.hypot(i.p[0]-ne.p[0],i.p[1]-ne.p[1],i.p[2]-ne.p[2]);if(!ne.hit&&he>=Re){if(ne.hit=!0,be.sound&&n.nuke(Re),Re<1800&&!_e.pilot)nd(i,"\uD575\uD3ED\uBC1C\uC5D0 \uD718\uB9D0\uB838\uC5B4\uC694")&&(f.fx.flash=1,f.fx.shake=2.5,n.crash(),s&&nt("\uD30C\uAD34! \uD575\uD3ED\uBC1C \uCDA9\uACA9\uD30C\uC5D0 \uD718\uB9D0\uB838\uC5B4\uC694",3e3));else if(Re<12e3){let Be=1-Re/12e3;f.fx.shake=Math.max(f.fx.shake,.5+1.8*Be);let Ze=[i.p[0]-ne.p[0],i.p[1]-ne.p[1],i.p[2]-ne.p[2]].map(ye=>ye/(Re||1));for(let ye=0;ye<3;ye++)i.v[ye]+=Ze[ye]*45*Be*Be;s&&Be>.3&&nt("\uCDA9\uACA9\uD30C!",1400)}}ne.t>60&&u.splice(F,1)}if(i.target&&i.target.earth&&i.pid==="earth"){let F=ls(i);F.dist<2500&&l!==i.target.name?(l=i.target.name,R.nav=!1,n.blip(),nt(`\uBAA9\uC801\uC9C0 ${i.target.name} \uC0C1\uACF5\uC774\uC5D0\uC694`,3e3)):F.dist>6e3&&l===i.target.name&&(l=null)}let I=R.on;Ee=ip(R,i,Ee,se),I&&!R.on&&(n.apOff&&n.apOff(),nt(`\uC624\uD1A0\uD30C\uC77C\uB7FF \uD574\uC81C \xB7 ${R.why}`,2400)),je.inp=Ee;let $=td(i,Ee,se,f.groundAt);for(let[F,ne]of $)F==="boom"?(f.fx.boom=1,f.fx.shake=.6,n.boom()):F==="charge"?n.charge():F==="overdrive"?(f.fx.shake=.35,n.overdrive(),be.callouts&&n.say(["overdriveEngaged"])):F==="crash"?(f.fx.flash=.7,f.fx.shake=1.5,n.crash(),f.weapons.explode(i.p.slice(),2.2),s&&!f.weapons.pilot&&nt("\uCD94\uB77D! "+ne,2600)):F==="land"&&s?(n.blip(),f.fx.shake=.4,nt(`${ne.planet} \uCC29\uB959 \uC131\uACF5 \xB7 \uD558\uAC15 ${ne.sink.toFixed(1)} m/s \xB7 ${Math.round(ne.kmh)} km/h`,3200)):F==="takeoff"&&s?nt(i.hover?"\uC774\uB959!":"\uC774\uB959! G\uB85C \uBC14\uD034\uB97C \uC62C\uB9AC\uC138\uC694"):F==="gear"&&s?(n.gear(ne),nt(ne?"\uBC14\uD034 \uB0B4\uB9AC\uB294 \uC911\u2026":"\uBC14\uD034 \uC62C\uB9AC\uB294 \uC911\u2026",1400)):F==="gearLocked"&&s?(n.gearLock(),f.fx.shake=Math.max(f.fx.shake,.12),nt(ne?"\uBC14\uD034 \uB0B4\uB9BC \xB7 \uACE0\uC815":"\uBC14\uD034 \uC62C\uB9BC \xB7 \uC218\uB0A9 \uC644\uB8CC",1400)):F==="odPhase"?n.modePhase(ne):F==="engine"&&s?(Xt={id:ne,t:0},ne==="AFTERBURNER"&&n.afterburner(),ne==="SCRAMJET"&&i.od.state==="idle"&&nt("\uC2A4\uD06C\uB7A8\uC81C\uD2B8 \uC810\uD654",1800),ne==="FUSION"&&!i.onGround&&!i.hover&&nt(i.P.air&&i.P.air.oxygen?"\uD575\uC735\uD569 \uB85C\uCF13 \xB7 \uACF5\uAE30\uAC00 \uB108\uBB34 \uD76C\uBC15\uD574\uC694":"\uD575\uC735\uD569 \uB85C\uCF13",1800)):F==="ftlMenu"&&s?we(!0):F==="toast"&&s&&nt(ne);if(Xt&&(Xt.t+=se)>.7){let F={TURBOFAN:"engTurbofan",AFTERBURNER:"engAfterburner",RAMJET:"engRamjet",SCRAMJET:"engScramjet",FUSION:"engFusion",VTOL:"engVtol"}[Xt.id];i.engine===Xt.id&&F&&F!==_n&&!i.onGround&&be.callouts&&be.sound&&i.od.state==="idle"&&(n.say([F]),_n=F),i.engine===Xt.id&&(_n=F),Xt=null}s&&si[i.pid]&&i.alt>si[i.pid].up&&i.crashT<=0&&we(!1);let Y=od(r,i,se,{enabled:s&&be.gpws&&!f.weapons.pilot,callouts:be.callouts,groundAt:f.groundAt});Y.say&&be.sound&&n.say(Y.say,Y.interrupt),n.shaker(Y.shaker&&s&&be.sound&&be.gpws),(zn-=se)<0&&(zn=2,f.setTime(be.tod,i.lon,i.lat),r.dur=n.durations()),be.sound&&n.update(i),vt(se)}let de=s&&!o?g.readLook():{dy:0,dp:0,held:!1};f.lookBy(de.dy,de.dp,de.held),f.update(i,se,H),s&&be.map&&(Hn-=se)<=0&&(Hn=1/15,A.draw(i,mt())),Tn.draw(i,f.scene.camera,{show:s&&!o&&!a&&be.hud==="fighter"&&i.ftl.state==="idle"&&i.crashT<=0&&!f.weapons.pilot,warp:!1,space:sr(i),alertLevel:r.alert&&r.alert.level,headingY:innerHeight-64,dt:se,extra:i.target&&i.target.earth?(()=>{let Ee=ls(i),_e=(Math.round(Ee.brg*ci)%360+360)%360,v=i.kmh>50?Ee.dist/(i.kmh/3.6):0,I=v>3600?`${Math.floor(v/3600)}\uC2DC\uAC04 ${Math.round(v%3600/60)}\uBD84`:v>60?`${Math.round(v/60)}\uBD84`:v>0?`${Math.round(v)}\uCD08`:"";return[[`\u25B6 ${i.target.name}`],[`${ke(Ee.dist)} \xB7 ${String(_e).padStart(3,"0")}\xB0${I?` \xB7 ${I}`:""}${R.on&&R.nav?" \xB7 AP NAV":""}`]]})():null})}addEventListener("online",()=>{f&&(f.setImagery(be.imagery),be.photoreal&&!f.photoreal&&m(!1))}),document.addEventListener("visibilitychange",()=>{document.hidden&&s&&!c&&V(!0)}),document.addEventListener("gesturestart",H=>H.preventDefault()),await O(),Oe("boot").classList.add("hide"),Oe("start").classList.remove("hide"),B(),window.skyrush={get world(){return f},get state(){return i},get space(){return N},get sview(){return z},settings:be,dbg:je,openTargets:ge,target:H=>{let se=Xi[H]?{kind:"body",id:H,name:Xi[H].name}:null;return ie?(N.target=se,N.align=!!se):ue=se,!!se},enterSpace:we,snapshotAt:_s}}xb().catch(n=>{console.error(n),Oe("bootMsg").textContent="\uC2DC\uC791\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694: "+(n&&n.message?n.message:n)});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
