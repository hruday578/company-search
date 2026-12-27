# Company name search code

---

## 👤 Human

---

## 🤖 Claude

<details>
<summary>💭 Thinking</summary>



</details>

I'll look at your company list first, so the steps fit the real data.

<details>
<summary>💭 Thinking</summary>



</details>

## Your task

FileSure holds records of Indian companies and LLPs. As a hiring test, they want **one web page** where someone types a company name, even badly, and finds the right company. The list has 600 made-up companies. CAs, lawyers and business owners are the imagined users.

It's due **Sunday, 27 December, 11:59 pm IST**. You send four things: a live link, a public GitHub repo, your AI chats (**including this one, unedited**) and a video of up to 10 minutes.

## What I found in your CSV

- **Columns:** company number, name, old name, state, incorporation date, status and paid-up capital.
- **Twins are the real challenge.** 308 of the 600 rows share their exact name with another row. "Devgiri Chemicals Private Limited" appears 5 times, so each result must show more than the name.
- **Old names matter.** 90 companies have one, often written "Pvt Ltd" instead of "Private Limited".
- **Filters are small.** There are 10 states and 4 statuses (Active, Amalgamated, Strike Off, Under Liquidation).

## What you need

| Need | For |
|---|---|
| [VS Code](https://code.visualstudio.com) | Writing code |
| [Git](https://git-scm.com) and a [GitHub](https://github.com) account | Saving and hosting code |
| [Python](https://python.org) | Running the page on your laptop |
| Chrome and your phone | Testing |
| [OBS Studio](https://obsproject.com) or Zoom | Recording the video |

We'll use plain **HTML, CSS and JavaScript**: no framework or build step, so it's easier to explain.

## Step by step

### 1. Set up (15 min)
Check the tools. On Mac, type `python3` wherever I write `python`.
```bash
git --version
python --version
```
Create the project:
```bash
mkdir company-search
cd company-search
mkdir data ai-chats
git init
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
code .
```
If `code .` fails, open the folder from VS Code. Put `companies.csv` in `data/`, and create `index.html`, `style.css`, `search.js`, `app.js` and `README.md`.

### 2. Page structure (20 min)
`index.html` holds the search box, two filters, a result count and the results list.

Run it, then open http://localhost:8000:
```bash
python -m http.server 8000
```

### 3. Search logic (60 min)
This goes in `search.js`, and it's the part to understand best:
- **Clean the text:** ignore capitals and punctuation, and treat "Pvt Ltd" like "Private Limited".
- **Allow typos:** compare word by word, counting how many letters differ.
- **Rank:** exact match first, then start of name, then close spelling. Current names rank above old names.
- **Company numbers:** match full or partial numbers.

### 4. Results and filters (30 min)
`app.js` loads the CSV and draws the results. Each card shows name, number, state, year, status, capital and old name. Say when a result matched on the old name.

Handle these states: empty box, no match (suggest what to try), filters hiding all matches (offer to clear them), very long input, and a CSV that fails to load.

### 5. Design and testing (40 min)
Aim for a calm, readable page with clear status labels and a single column on phones. Try these:

| Type this | Expect |
|---|---|
| `devgri chemicals` | All the Devgiri Chemicals twins |
| `udayan chemicals` | The Tamil Nadu Devgiri, via its old name |
| `U53599GJ2003PTC105617` | That exact company |
| `zzzzqqq` | A helpful "no match" message |

### 6. Upload to GitHub (10 min)
On GitHub, create an empty **public** repository called `company-search`. Then run this, replacing `USERNAME`:
```bash
git add .
git commit -m "Add company search"
git branch -M main
git remote add origin https://github.com/USERNAME/company-search.git
git push -u origin main
```
For later changes:
```bash
git add .
git commit -m "Describe what changed"
git push
```

### 7. Put it online (5 min)
In the repo, go to **Settings → Pages → Deploy from a branch → main, / (root) → Save**. Your page will appear at `https://USERNAME.github.io/company-search/`. Open it in a private window and on your phone.

### 8. Chats and video
Save each AI chat into `ai-chats/` using an export extension or Print → Save as PDF, then push again.

For the video: demo (2 min), one design decision (2 min), code walkthrough (4 min), one AI mistake and how you caught it (2 min). **Note real mistakes as they happen**, with a screenshot.

## Next
We can start with steps 2 and 3. Send me this:

> "Write index.html and search.js for my company search using plain JavaScript. Explain each function simply, and give me test cases so I can check it."

Test what I give you before accepting it. That's what they're judging, and you may have to change the code live in the next round.

---

## 👤 Human

want i want you to do is create all the reqired code and create a zip file and then give me the code to unzip and excete in my windows powershell and also exaplin me whihc file consists what and where and why we are useing them in this assignment 

---

## 🤖 Claude

<details>
<summary>💭 Thinking</summary>



</details>

I'll look at your company list first, then build the search page around what's in it.

<details>
<summary>💭 Thinking</summary>



</details>

<details>
<summary>💭 Thinking</summary>



</details>

<details>
<summary>💭 Thinking</summary>



</details>

I've built the project and zipped it as `company-search.zip`. The search tests pass, but I haven't opened the page in a browser, so check the design and layout yourself.

## Your task
FileSure wants a search page over 600 made-up companies that finds the right one even when the name is misspelt or out of date. You send a **live link, a public GitHub repo, your AI chats and a video (10 minutes or less)** by **Sunday, 27 December, 11:59 pm IST**.

## What you need
You need a GitHub account, a code editor (VS Code is fine), Git, Python (to run the page locally) and Node.js (only for the tests). To install anything missing, run this in PowerShell, then reopen it:

```powershell
winget install Git.Git
winget install Python.Python.3.13
winget install OpenJS.NodeJS.LTS
```

## Unzip and run
Download the zip to your Downloads folder, then:

```powershell
Expand-Archive "$HOME\Downloads\company-search.zip" -DestinationPath "$HOME\Projects"
cd "$HOME\Projects\company-search"
node test.js                 # should print: All tests passed
py -m http.server 8000       # keep this window open
```

Open http://localhost:8000. Press Ctrl+C to stop. Double-clicking `index.html` won't work, because the browser blocks it from reading the CSV.

## What each file does

| File | What it does | Why it's there |
|---|---|---|
| `index.html` | Search box, filters, results area | The page's structure |
| `style.css` | Colours, type, phone layout | Design is judged as much as code |
| `search.js` | Typo, old-name and number matching; CSV reading | Keeps the logic separate and testable |
| `app.js` | Loads data, shows results, handles clicks | Connects the search to the page |
| `data/companies.csv` | The 600 companies | The data being searched |
| `test.js` | Checks typos, old names, numbers, nonsense | Shows the search works |
| `README.md` | How to run it | For the reviewer |
| `ai-chats/` | Your exported chats | Required by FileSure |

## How the search works
1. It ignores capitals, punctuation and endings like "Pvt Ltd".
2. It allows one typo in words of 4–6 letters and two in longer words.
3. It checks current and old names, and ranks closer matches first.
4. Input that looks like a company number is matched against numbers instead.

For your "design decision", you could explain how **twins are handled**: companies sharing a name get a warning, and each result shows number, state, date and capital.

## Put it online
Create an empty **public** repo named `company-search` on GitHub. Then, in a second PowerShell window inside the project folder (replace `YOUR-USERNAME`):

```powershell
git init -b main
git add .
git commit -m "Company search"
git remote add origin https://github.com/YOUR-USERNAME/company-search.git
git push -u origin main
```

If the commit asks who you are, set `git config --global user.name "Your Name"` and `git config --global user.email "you@example.com"`, then commit again.

On GitHub, go to **Settings → Pages → Deploy from a branch → main, / (root) → Save**. After a minute or two your link will be `https://YOUR-USERNAME.github.io/company-search/`.

## Before you send
- **Test it on your phone and laptop.** Try misspellings, filters with no results and very long text.
- **Save this chat unedited** into `ai-chats/`, along with any others you used for the task, then run `git add .`, `git commit -m "Add AI chats"` and `git push`.
- **Read `search.js` and `app.js` until you can explain them.** The next round asks you to change the page live.
- **Find a real AI mistake for the video.** Note anything that behaves or looks wrong while testing, ask me to fix it, and show that exchange.

---

## 👤 Human

what is the core logic here that we have implemented to get this result that finds the right one even when the name is misspelt or out of date. how did we achive this

---

## 🤖 Claude

<details>
<summary>💭 Thinking</summary>



</details>

The core idea is that we **don't ask "is this text identical?" but "how close is it?"**, then show the closest companies first. All of this is in `search.js`.

**1. Clean both sides (`nameWords`).** The typed text and each company name are lowercased, stripped of punctuation and split into words. "Private", "Pvt", "Limited", "Ltd" and "LLP" are dropped, because people type them inconsistently.

**2. Count typos (`distance`).** This counts the fewest edits that turn one word into another: adding, removing, replacing or swapping two neighbouring letters. It's known as Damerau-Levenshtein distance (here the simpler "optimal string alignment" version). `blupeak` → `bluepeak` is one edit.

**3. Score each word (`wordScore`).**

| Typed word compared with name word | Score |
|---|---|
| Exactly the same | 1 |
| Start of the word (`blue` → `bluepeak`) | 0.9 |
| Within the typo limit | below 0.8, lower with more typos |
| Anything else | 0 |

Words under 4 letters get no typo allowance, 4–6 letters get one, and longer words get two.

**4. Score the whole name (`nameScore`).** Every typed word must match something, and the word scores are averaged. Names with extra words lose a little. It also handles missing or extra spaces (`bluepeakinfra`).

**5. Handle out-of-date names (`search`).** Each company is scored twice, on its current name and its old name, and the higher score wins. The old-name score is multiplied by 0.97, so a current name wins a tie. We don't guess old names; they come from the `old_name` column.

### Example: `blupeak infra` against "Bluepeak Infra India Limited"
- `blupeak` has one typo, so it scores 0.65.
- `infra` is exact, so it scores 1.
- The average is 0.825, minus 0.01 for the extra word "India", giving **0.815**.

### A flaw you should know about
A misspelt ending such as **"Privte"** or **"Limted"** isn't recognised as an ending. The search then expects it to match a word in the company's name, and returns nothing.

To fix it, replace `nameWords` in `search.js` with this:

```js
function isLegal(w) {
  return LEGAL.has(w) || (w.length >= 6 && ['private','limited'].some(l => distance(w, l) <= 1));
}
function nameWords(text) {
  return words(text).filter(w => !isLegal(w));
}
```

I haven't run this change. Search `bluepeak infra limted` before and after, and run `node test.js`. This is also a genuine AI mistake you can show in your video: the first version missed it.

**In one sentence for your video:** "I clean the text, allow a few typos per word, check both current and old names, and rank by closeness."

---

