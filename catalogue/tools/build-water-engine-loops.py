"""Loop the approved Squalo/Vortice audition FX, no external recordings.
Pass the two original 2.6 s MP3 previews as arguments. The high-load plateau
is preserved and crossfaded; runtime playbackRate supplies the RPM sweep.
"""
from pathlib import Path
import sys, subprocess, wave, numpy as np
from scipy.signal import butter,sosfiltfilt
SR=24000
ROOT=Path(__file__).resolve().parents[2]
def build(source,name):
    x=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',source,'-ac','1','-ar',str(SR),'-f','f32le','-']),dtype=np.float32).astype(float)
    part=x[int(1.43*SR):int(2.01*SR)]
    part=sosfiltfilt(butter(2,30,fs=SR,btype='highpass',output='sos'),part)
    fade=int(.065*SR);n=len(part)-fade
    y=part[:n].copy()
    blend=.5-.5*np.cos(np.linspace(0,np.pi,fade))
    y[:fade]=part[n:n+fade]*(1-blend)+part[:fade]*blend
    y-=y.mean()
    y*=.78/np.max(np.abs(y))
    pcm=np.rint(np.clip(y,-1,1)*32767).astype('<i2').tobytes()
    for dest in ['site','site/lab-r22d']:
        p=ROOT/dest/'assets/audio-gara-r1'/f'{name}_loop.wav'
        with wave.open(str(p),'wb') as f:
            f.setnchannels(1);f.setsampwidth(2);f.setframerate(SR);f.writeframes(pcm)
    print(name,len(y)/SR,'sec; peak',round(abs(y).max(),3),'seam delta',round(abs(y[-1]-y[0]),4),'rms',round(np.sqrt(np.mean(y*y)),3))
if __name__=='__main__':
    build(sys.argv[1],'outboard');build(sys.argv[2],'liftfan')
