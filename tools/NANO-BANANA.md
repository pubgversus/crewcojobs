# Image generation for this site

The shared toolkit and full how-to live at `C:\Users\Jorge Uvalle\.claude\nano-banana\README.md`.
The scripts in this folder (nb3.ps1, split-layers.ps1, make-layers.ps1, make-mask.ps1, mask-edit.ps1,
make-flyer.ps1, gauntlet1/2.ps1) are the project copies; the key is read from `~\.claude\secrets\google-ai-studio.key`.

Site photo pipeline: generate (16:9) -> split-layers -> make-layers -> three `.layer` divs with data-depth in the HTML.
Raw generations and split layers stay in `.secrets\gen\` (gitignored).
