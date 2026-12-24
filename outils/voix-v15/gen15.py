"""OmniVoice ref eleven, v15 (Shorts « expliqué avec » lot 2, 24/12) : prises libres (L) et prises a 16 car/s (R), variantes d'ecriture du site. Reprend ou il s'est arrete. Aucun son joue."""
import json, time, subprocess
from pathlib import Path
import numpy as np
import mlx.core as mx
from mlx_audio.tts.utils import load_model
from mlx_audio.audio_io import write as audio_write
import mlx_whisper
ICI = Path(__file__).resolve().parent
REF = Path.home() / "Music/voix-locale-test/reference"
refwav, reftxt = str(REF / "eleven_dominos_13s.wav"), (REF / "eleven_dominos_13s.txt").read_text().strip()
CH = json.load(open(ICI / "chunks.json"))
m = load_model("mlx-community/OmniVoice-bfloat16"); sr = m.sample_rate
J = ICI / "takes.json"
rap = json.load(open(J)) if J.exists() else {}
t00 = time.time()
for cle, lab, texte, rate, i in CH:
    k = f"{cle}/{lab}"
    if k in rap: continue
    (ICI / "takes" / cle).mkdir(parents=True, exist_ok=True)
    kw = dict(text=texte, language="fr", ref_audio=refwav, ref_text=reftxt, ref_audio_max_duration_s=13.5)
    if rate: kw["duration_s"] = max(1.2, len(texte) / rate)
    mx.random.seed(15000 + i * 131 + len(texte) + (7 if rate else 0))
    try: a = np.concatenate([np.array(r.audio) for r in m.generate(**kw)])
    except Exception as e:
        print("ERR", k, repr(e)[:200], flush=True); continue
    f = ICI / "takes" / f"{k}.wav"; audio_write(str(f), a, sr)
    hyp = mlx_whisper.transcribe(str(f), path_or_hf_repo="mlx-community/whisper-large-v3-turbo", language="fr")["text"].strip()
    rap[k] = {"texte": texte, "rate": rate, "duree_s": round(len(a) / sr, 2), "whisper": hyp}
    json.dump(rap, open(J, "w"), ensure_ascii=False, indent=1)
    print(k, rap[k]["duree_s"], round(time.time() - t00), "s", flush=True)
subprocess.run(["tar", "czf", str(ICI / "takes.tar.gz"), "-C", str(ICI), "takes", "takes.json"])
print("FINI", len(rap), "prises")
