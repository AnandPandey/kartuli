# როგორ ჩავერთო

გამოცდილება საჭირო არ არის. ერთი პატარა, სასარგებლო ცვლილება საკმარისია.

**არ გინდათ არაფრის დაყენება?** გახსენით პროექტი ბრაუზერში: [GitHub Codespaces](https://codespaces.new/anipiro/kartuli).

1. აირჩიეთ თავისუფალი [issue](https://github.com/anipiro/kartuli/issues?q=is%3Aissue+is%3Aopen+no%3Aassignee) და კომენტარში დაწერეთ `/take`. ის მაშინვე თქვენზე ჩაიწერება. ერთ ადამიანს ერთი დავალება შეუძლია აიღოს, რომ ახალ მონაწილეებსაც დარჩეთ.
2. დააჭირეთ **Fork** და ჩამოტვირთეთ თქვენი ასლი: `git clone https://github.com/თქვენი-სახელი/kartuli`
3. შექმენით ტოტი: `git checkout -b my-change`
4. შეიტანეთ ცვლილება და დაამატეთ ტესტი ფაილში `test/index.test.js`.
5. გაუშვით `npm test`. საჭიროა Node 20 ან უფრო ახალი.
6. ატვირთეთ ცვლილება და გახსენით pull request. მოკლედ დაწერეთ, რა შეცვალეთ და რატომ.

ხელოვნური ინტელექტის გამოყენება შეგიძლიათ, მაგრამ კოდი თქვენ უნდა გესმოდეთ და ამის შესახებ pull request-ში დაწეროთ.

# How to contribute

No experience needed. One small, useful change is enough.

**You do not need to know Georgian.** Pick an issue marked [no Georgian needed](https://github.com/anipiro/kartuli/issues?q=is%3Aissue+is%3Aopen+label%3A%22no+Georgian+needed%22) and use the [letter table](docs/alphabet.md).

**Do not want to install anything?** Open the project in your browser with [GitHub Codespaces](https://codespaces.new/anipiro/kartuli). It uses your own free GitHub hours.

**Prefer Python?** See the [Python guide](python/README.md).

1. Pick a free [issue](https://github.com/anipiro/kartuli/issues?q=is%3Aissue+is%3Aopen+no%3Aassignee) and comment `/take`. It is assigned to you at once. Each person can take one task, so that more new people get a first contribution.
2. Press **Fork** and clone your copy: `git clone https://github.com/YOUR-NAME/kartuli`
3. Make a branch: `git checkout -b my-change`
4. Make the change and add a test in `test/index.test.js`.
5. Run `npm test`. You need Node 20 or newer.
6. Push, open a pull request, and say briefly what changed and why.

You may use AI tools, but you must understand the code and say so in the pull request.

## Code style

- Plain JavaScript modules (Node 20 or newer) or plain Python (3.10 or newer), with no dependencies.
- Small functions and clear names. Follow the style of the file you change.
- A new JavaScript function is exported in `src/index.js` and described in `src/index.d.ts`.

## Winter of Code Social

Taking part in [Winter of Code Social](https://woc.codesocial.tech)? Register there first, and say so in your pull request. Issues show their difficulty: `level 1` is small, `level 2` needs more work, `level 3` is the hardest. Before merging, the maintainer adds `wocs` and one level to your pull request. The level of the finished work can differ from the level of the issue.

## What gets merged

- It solves a real problem and has a test.
- For language questions, it names a source or gives examples.
- One change per pull request. Empty changes made only to raise a count are closed.

Be kind and patient. Questions in Georgian or English are both welcome.
