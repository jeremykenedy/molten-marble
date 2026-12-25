#extension GL_OES_standard_derivatives : enable
precision highp float;
varying vec2 uv;
uniform float time, aspect, intensity, palette, density;
uniform sampler2D noiseTex;

// Cubic interpolation keeps the pigment smooth through every lattice cell.
vec4 noiseField(vec2 p) {
    vec2 f = fract(p);
    return texture2D(noiseTex,(floor(p)+f*f*(3.0-2.0*f)+0.5)/512.0)-0.5;
}
mat2 rotate(float a) {
    return mat2(cos(a),sin(a),-sin(a),cos(a));
}
vec2 whirl(vec2 p, vec2 c,float angle) {
    vec2 d=p-c;
    return c + rotate(angle*exp(-dot(d,d)*0.62))*d;
}
void main(){
    float t=time*0.24;
    vec2 screen=(uv-0.5)*vec2(aspect,1.);
    vec2 p=rotate(0.48+0.20*sin(t*0.4))*screen*(2.2+0.57*density);
    p=whirl(p,vec2(-0.83,0.35*sin(t*.62)),2.5+1.7*sin(t*.6));
    p=whirl(p,vec2(0.73,.21*cos(t*.42)),-2.9+1.9*cos(t*.72));
    vec2 drift=vec2(.23*t,-.09*t);
    p+=noiseField(.79*p+drift).rg*.86;
    p+=noiseField(p*1.57-drift*.42).ba*.30;
    p+=noiseField(p*3.25+drift*.18).rg*.085;
    p+=noiseField(p*8.4).ba*.019;
    vec4 pools=noiseField(p*.96+drift*.27);
    vec4 threads=noiseField(p*2.93+drift*.11);
    float f=p.y*.68+pools.r*.87+threads.g*.18+noiseField(p*7.2).b*.022;
    float strata=f*22.+pools.a*4.;
    float broad=.5+.5*sin(strata*.45+sin(f*4.)*.75);
    float folds=.5+.5*sin(strata*2.1+threads.r);
    float aa=fwidth(strata);
    float hair=sin(strata*12.0+threads.b*5.)*(1.-smoothstep(.06,.23,aa));
    vec3 dark=vec3(.007,.016,.053),mid=vec3(.014,.21,.29);
    vec3 pearl=vec3(.83,.94,.92),gold=vec3(1.,.63,.21);
    if(palette>.5){
        dark=vec3(.005,.03,.04);mid=vec3(.035,.43,.32);
        pearl=vec3(.98,.97,.77);gold=vec3(1.,.79,.37);
    }
    if(palette>1.5){
        dark=vec3(.051,.008,.06);mid=vec3(.49,.053,.14);
        pearl=vec3(.98,.69,.60);gold=vec3(1.,.48,.24);
    }
    vec3 ink=mix(dark,mid,smoothstep(.15,.95,broad+.33*pools.a));
    ink=mix(ink,pearl,smoothstep(.64,1.17,broad+.23*folds+.18*threads.a));
    ink*=.79+.21*folds+.062*hair;
    float ridge=abs(sin(strata+.5*threads.r));
    float foil=1.-smoothstep(.028,.084+min(.2,aa),ridge);
    foil*=smoothstep(-.35,.18,pools.b+.22*threads.a);
    vec2 grad=vec2(dFdx(f),dFdy(f));
    vec3 n=normalize(vec3(-grad*87.,1.));
    float shine=pow(max(0.,dot(n,normalize(vec3(.17*cos(t),-.35,1.)))),24.);
    float grain=noiseField(p*183.).g;
    vec3 color=mix(ink,gold*(.7+grain*.55+2.*shine),foil);
    color+=pearl*.15*shine*(.2+folds);
    color*=intensity*(1.-.24*dot(screen,screen));
    color+=grain*.008;
    gl_FragColor=vec4(pow(clamp(color,0.,1.),vec3(.82)),1.);
}
