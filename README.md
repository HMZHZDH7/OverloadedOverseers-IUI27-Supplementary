# Overloaded Overseers: supplementary material

This repository contains the supplementary material for the IUI'27 paper *Overloaded Overseers*: the Discharge Importer prototype used in the user study in Czechia, and the scripts used to analyse the study data.

| Folder | Contents |
| --- | --- |
| [`discharge-importer/`](discharge-importer/README.md) | The prototype: a stroke discharge letter next to a registry form that is pre-filled automatically, with confidence colour-coding and links from each field to the passages it came from. See its README for how to install and launch it. |
| [`analysis/`](analysis/README.md) | Python scripts for the gaze recordings and the interaction data. See its README for what each script does and how to run it on your own data. |

## Quick start

Run the prototype (needs [Node.js](https://nodejs.org/) 18 or newer):

```
cd discharge-importer
npm install
npm start
```

Run an analysis script (needs Python 3). Set the paths in `analysis/config.py` first:

```
cd analysis
pip install -r requirements.txt
python Fixation.py
```

## License

[MIT](LICENSE)
