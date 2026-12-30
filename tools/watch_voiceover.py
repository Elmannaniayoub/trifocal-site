#!/usr/bin/env python3
# Trif-Ocal watch ads: new darija voice-over with Gemini TTS through OpenRouter.
# Usage:  python3 voiceover.py <folder with the videos>
# Needs:  OPENROUTER_API_KEY in the environment, ffmpeg, python3-requests.
import os, sys, json, subprocess, glob, time, requests

KEY = os.environ.get("OPENROUTER_API_KEY")
if not KEY:
    sys.exit("Put your key first:  export OPENROUTER_API_KEY=sk-or-...")
MODEL = os.environ.get("TTS_MODEL", "google/gemini-2.5-pro-tts")
VOICE = os.environ.get("TTS_VOICE", "Charon")          # male voice
STYLE = ("Read this in Moroccan Darija (Moroccan Arabic), like a young Moroccan man "
         "talking to his friend in a street-style product video: confident, energetic, "
         "natural, a bit fast. Not Modern Standard Arabic, not an Egyptian or Gulf accent.")
MAXLEN = 30.0          # long videos are cut to their first 30 seconds

T = "التوصيل فابور، والخلاص عند الاستلام. جربها قبل ما تخلصها. كليكي على الرابط وطلبها دابا."
T2 = "التوصيل فابور لجميع المدن، وجربها قبل ما تخلصها. كليكي على الرابط."

S = {
 # transparent watches
 "o0DXcE4geI8j": "شوف هاد الساعة... شفافة كاملة، حتى الحزام. الداخل ديالها كيبان من كل جيهة. ستيل ماشي عادي، وخفيفة فاليد. " + T2,
 "o0m0AWrFiPYi": "صاحبي، شوف هاد الساعة قبل ما تدوز. الإطار شفاف كامل، والوجه كحل وفيه تفاصيل بزاف. كتبان تقيلة، ولكن فاليد خفيفة. الحزام ديال الكاوتشو، مريح. لبسها مع أي حاجة، كتعطيك واحد الستيل. " + T,
 "o8Mak3wEiaBA": "واش عمرك شفتي ساعة بحال هادي؟ الإطار شفاف، والحزام كحل. كتبان واعرة فاليد، وكلشي غادي يسولك عليها. " + T2,
 "oAF0geRGGHaU": "هادي هي الساعة لي كتبان من كل جيهة. شفافة من القدام، شفافة من اللور، وحتى الحزام شفاف. خفيفة ومريحة النهار كامل. " + T2,
 "oIJQYDfEhgCA": "لبسها وشوف الفرق. ساعة شفافة، كتبان زوينة على اليد، ومريحة بزاف. " + T2,
 "oQBfAqTYbFTI": "ساعة شفافة، والوجه فيه تفاصيل كثيرة. كل ما تحرك يدك كتبان ليك حاجة جديدة. ستيل ديال الرجال لي كيحبو يبانو. " + T2,
 "oUQ4IVEDL6fE": "شوف معايا... كنحل البواطة، وها هي الساعة. شفافة كاملة، الإطار والحزام. حطها فيدك وغادي تحس بالفرق. خفيفة، مريحة، والستيل ديالها ماشي عادي. " + T,
 "ogICvi1I7ABi": "ساعة شفافة، بحزام كحل. الإطار كيبان من كل جيهة، والوجه فيه تفاصيل دقيقة. " + T2,
 # dragon watches
 "o0Mfg1sIAGIx": "هادي ماشي ساعة عادية... التنين مرسوم فالوجه ديالها، والإطار كحل وقاصح. كل ما تحرك يدك كتلمع. " + T2,
 "owTCX6Q3lidC": "التنين فالوجه، والإطار كحل. ساعة كتجبد العين من بعيد. " + T2,
 "ref_ssstik": "شوف هاد الساعة ديال التنين. الوجه ملون وكيلمع، والإطار كحل وقاصح. فاليد كتبان واعرة بزاف، وكلشي غادي يسولك منين جبتيها. " + T2,
 "tiktok_74737": "هاد الساعة ماشي غير زوينة... شوف القياس ديالها. الوجه كبير، والتنين مرسوم فيه بالتفاصيل. الإطار كحل وقاصح، والحزام ديال الكاوتشو مريح. للي كيحب الساعات الكبار لي كيبانو. " + T,
 # yellow watches
 "oIfbVYgiAgAK": "بغيتي ساعة كتشد العين؟ ها هي. الحزام صفر، والإطار كحل وقاصح، والوجه فيه تفاصيل كثيرة. ملي تلبسها، كلشي كيشوف فيدك. ستيل ديال الشباب، كتمشي مع اللبسة ديال الصيف وديال السبور. " + T,
 "oQJEQGCUDATI": "الصفر والكحل... كومبيني واعر. ساعة كتبان من بعيد، ومريحة فاليد. " + T2,
 "oYDS2riEIAw1": "شوف هاد الساعة الصفرا. الإطار كحل وقاصح، والوجه فيه بزاف ديال التفاصيل. الحزام ديال الكاوتشو، ما كيضرش وما كيعرقش. لبسها مع الجين ولا مع لبسة السبور، كتعطيك ستيل. " + T,
 "ogCEteYYQdzR": "جات لي الساعة، نحلو البواطة مع بعض. ها هي... الحزام صفر، والإطار كحل وتقيل. الوجه فيه تفاصيل كثيرة، والجودة باينة. ملي لبستها، حسيت براسي لابس ساعة ديال الماركات. " + T,
 # multi-dial (4 mode) watches
 "o4RosB7tAjTE": "ساعة وحدة، وفيها أربعة ديال الوجوه! ستيل عسكري، والحزام ديال الجلد. للي بغا ساعة ماشي بحال الناس. " + T2,
 "oMVs5QcDqBqm": "شوف هاد الساعة... ماشي وجه واحد، فيها أربعة ديال الوجوه. الحزام ديال الجلد، والستيل عسكري. كتبان واعرة فاليد، وكلشي كيسولك عليها. " + T2,
 "oYRanBthArNI": "أربعة ديال الوجوه فساعة وحدة، ومعاها بوصلة صغيرة. ستيل عسكري للرجال. " + T2,
 "ok9IrAYWSQ4D": "ساعة فيها أربعة ديال الوجوه، ستيل عسكري. " + T2,
 # survival watches
 "oQIoGZgAoFAL": "للي كيحب الخلا والتخييم... هادي الساعة لي خاصك. الحزام مصنوع من الحبل، يلا احتاجيتيه تحلو وتخدم بيه. وفيها بوصلة باش ما تتلفش. ساعة قاصحة، وتحمل كلشي. " + T,
 "ogMI50fSDDgb": "هادي ماشي غير ساعة... هادي عدة كاملة فيدك. الحزام ديالها حبل قاصح، وفيها بوصلة. للخلا، للتخييم، للصيد، ولا غير باش تبان. ساعة رجالية، تحمل كلشي. " + T,
 "tiktok_76819": "شوف هاد الساعة من قريب. الحزام ديالها حبل، والبوكلة فيها بوصلة. ساعة ديال الخلا والتخييم، قاصحة وتحمل. " + T2,
}

def run(*a):
    subprocess.run(a, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

def dur(f):
    return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries",
        "format=duration", "-of", "csv=p=0", f]).decode().strip())

def tts(text, out_wav):
    url = "https://openrouter.ai/api/v1/audio/speech"
    h = {"Authorization": f"Bearer {KEY}", "Content-Type": "application/json"}
    tries = [{"response_format": "mp3", "instructions": STYLE},
             {"response_format": "pcm", "instructions": STYLE},
             {"response_format": "mp3"}, {"response_format": "pcm"}]
    last = ""
    for extra in tries:
        body = {"model": MODEL, "voice": VOICE, "input": text, **extra}
        r = requests.post(url, headers=h, json=body, timeout=180)
        if r.status_code == 200 and len(r.content) > 2000:
            raw = out_wav + "." + extra["response_format"]
            open(raw, "wb").write(r.content)
            if extra["response_format"] == "pcm":
                run("ffmpeg", "-y", "-f", "s16le", "-ar", "24000", "-ac", "1", "-i", raw, out_wav)
            else:
                run("ffmpeg", "-y", "-i", raw, out_wav)
            return
        last = f"{r.status_code} {r.text[:300]}"
    raise RuntimeError("TTS failed: " + last)

def main():
    src = sys.argv[1] if len(sys.argv) > 1 else "."
    out = os.path.join(src, "voice_over")
    os.makedirs(out, exist_ok=True)
    vids = sorted(glob.glob(os.path.join(src, "*.mp4")))
    done = 0
    for v in vids:
        name = os.path.basename(v)
        if name.endswith("_vo.mp4"):
            continue
        key = next((k for k in S if name.startswith(k) or (k == "ref_ssstik" and name.startswith("ssstik"))), None)
        if not key:
            print("skip (no script):", name); continue
        base = os.path.join(out, os.path.splitext(name)[0])
        final = base + "_vo.mp4"
        if os.path.exists(final):
            print("already done:", name); done += 1; continue
        print("->", name)
        wav = base + "_voice.wav"
        if not os.path.exists(wav):
            tts(S[key], wav)
        a = dur(wav)
        d = min(dur(v), MAXLEN)
        f = max(0.75, min(1.4, d / (a + 0.6)))       # speed video so it fits the voice
        total = a + 0.8                              # video ends with the voice
        sfx = (f"anoisesrc=d=0.45:c=pink:a=0.6,bandpass=f=1800:w=1500,"
               f"afade=t=in:d=0.15,afade=t=out:st=0.15:d=0.3,volume=0.35[w];")
        flt = (f"[0:v]trim=0:{d},setpts=(PTS-STARTPTS)/{f:.4f},tpad=stop_mode=clone:stop_duration=8,fps=30,scale=1080:1920:force_original_aspect_ratio=decrease,"
               f"pad=1080:1920:(ow-iw)/2:(oh-ih)/2,setsar=1[v];"
               f"{sfx}[1:a]adelay=250|250,apad[vo];[w][vo]amix=inputs=2:normalize=0,alimiter=limit=0.95[a]")
        run("ffmpeg", "-y", "-i", v, "-i", wav, "-filter_complex", flt, "-map", "[v]", "-map", "[a]",
            "-t", f"{total:.2f}", "-c:v", "libx264", "-preset", "veryfast", "-crf", "20",
            "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "160k", "-movflags", "+faststart", final + ".tmp.mp4")
        os.replace(final + ".tmp.mp4", final)
        open(base + "_script.txt", "w").write(S[key] + "\n")
        done += 1
        print("   ok:", os.path.basename(final), f"({total:.1f}s)")
    print(f"\nFinished: {done} videos in {out}")

if __name__ == "__main__":
    main()
