# Vidyunmala website

Vidyunmala (विद्युन्माला) means "a garland of lightning".

## To change any words, papers or links

Edit **`content.js`** only. On GitHub: open `content.js`, click the pencil icon, change the text, then click **Commit changes**. The site updates in about a minute.

- To add a paper's DOI, paste the link between the quotes in `link: ""`.
- To add a service or paper, copy one whole `{ ... },` block and paste it below the last one.

## Files

| File | What it is |
|---|---|
| `content.js` | All the words on the site. **Edit this.** |
| `index.html` | Page layout |
| `assets/css/site.css` | Colours and design |
| `assets/js/site.js` | The two animations and page behaviour |

## Preview on your computer

```
python -m http.server 8080
```

Then open http://localhost:8080
