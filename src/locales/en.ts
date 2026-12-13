// The source of the message keys and the fallback language. Every other file in
// this folder must have exactly these keys and the same {placeholders}; the
// build fails on a missing or extra key and `tests/i18n.test.ts` checks the rest.
// Generated from obsidian-dev/tools/i18n/catalogs/<plugin>.txt by catalogs.mjs.
const en = {
  // Commands
  'command.roll': 'Roll dice…',
  'command.openHistory': 'Open roll history',
  'command.insertRoll': 'Insert inline dice roll',
  'command.writeMod': 'Write the results of dice-mod rolls in this note',
  'command.rerollNote': 'Reroll every dice roll in this note',

  // Notices
  'notice.noMod': 'This note has no dice-mod rolls.',
  'notice.modFailed': 'Dice-mod rolls that could not be rolled and stayed as they were: {count}.',
  'notice.cantRoll': 'Can\'t roll {formula}: {error}',
  'notice.noteChanged': 'The note changed; the dice-mod roll was not written.',
  'notice.copied': 'Copied.',
  'notice.noLegacy': 'No saved formulas from Dice Roller were found in this vault.',
  'notice.imported': 'Formulas imported: {count}.',

  // Tooltips
  'tip.modRoll': '{formula}\nClick to roll and write the result into the note',
  'tip.cantRoll': 'Can\'t roll: {error}',
  'tip.rollAgain': 'Click to roll again',
  'tip.rolled': 'Rolled {roll}\nClick to roll again',
  'tip.click': '{formula}\nClick to roll',
  'tip.average': 'average: {breakdown}',

  // Table rolls
  'table.noNote': 'The note "{name}" was not found',
  'table.noTableAt': 'No table at "{name}"',
  'table.noTable': 'The note has no table',
  'table.noRow': 'No row covers a roll of {roll}',
  'table.noColumn': 'The table has no column {column}',

  // Roll dialog
  'dialog.title': 'Roll dice',
  'dialog.formula': 'Formula',
  'dialog.clear': 'Clear the formula',
  'dialog.recent': 'Recent:',
  'dialog.roll': 'Roll',
  'dialog.insertRoll': 'Insert roll',
  'dialog.insertResult': 'Insert result',
  'dialog.hintEmpty': 'Type a formula such as 2d6+3, 4d6dl1 or 1d20kh1+5.',
  'dialog.hintReady': 'Enter to roll.',
  'dialog.rollDie': 'Roll 1d{faces}',

  // History view
  'view.title': 'Roll history',
  'view.clear': 'Clear the history',
  'view.empty': 'No rolls yet. Click a dice roll in a note, or roll one above.',
  'view.again': 'Roll again',
  'view.edit': 'Edit the formula',
  'view.copy': 'Copy the result',

  // Settings
  'setting.notes': 'Rolls in notes',
  'setting.showButton.name': 'Show a dice button',
  'setting.showButton.desc': 'Next to each result. Override one roll with |dice or |nodice.',
  'setting.showFormula.name': 'Show the formula with the result',
  'setting.showFormula.desc': 'Such as 2d6+3 → [3, 4]+3 → 10. Override one roll with |form or |noform.',
  'setting.rounding.name': 'Rounding',
  'setting.rounding.desc': 'For results with decimals, such as 1d6/4. Override one roll with |round, |ceil, |floor or |noround.',
  'setting.rounding.none': 'Two decimals',
  'setting.rounding.round': 'Round',
  'setting.rounding.up': 'Round up',
  'setting.rounding.down': 'Round down',
  'setting.signed.name': 'Plus sign on positive results',
  'setting.signed.desc': 'Shows +3 instead of 3. Override one roll with |signed.',
  'setting.defaultFaces.name': 'Faces of a die written without them',
  'setting.defaultFaces.desc': 'What 3d rolls. The default, 100, matches Dice Roller.',
  'setting.mod': 'Rolls that write into the note',
  'setting.modFormula.name': 'Write the formula and the dice',
  'setting.modFormula.desc': 'A dice-mod roll writes 2d6+3 -> [3, 4]+3 -> 10 instead of 10. Override one roll with |form or |noform.',
  'setting.escapeMod.name': 'Escape Markdown',
  'setting.escapeMod.desc': 'Writes \\[3, 4\\] so the dice do not read as a link.',
  'setting.history': 'History',
  'setting.logNoteRolls.name': 'Add rolls from notes',
  'setting.logNoteRolls.desc': 'Clicking a roll in a note adds it to the history. Rolls from the dialog and the history view are always added.',
  'setting.historySize.name': 'Rolls to keep',
  'setting.historySize.desc': 'Older rolls are dropped.',
  'setting.historySize.invalid': 'A whole number of 0 or more.',
  'setting.formulas': 'Saved formulas',
  'setting.formulasDesc': 'Use a name in place of a formula, alone (dice: attack) or inside one (dice: attack + 2).',
  'setting.addFormula': 'Add formula',
  'setting.legacy.name': 'Import from Dice Roller',
  'setting.legacy.desc': 'Copies the saved formulas of Dice Roller in this vault. Formulas with the same name are replaced.',
  'setting.import': 'Import',

  // Add-formula dialog
  'formula.name': 'Name',
  'formula.nameDesc': 'One word, such as attack or fireball.',
  'formula.formulaDesc': 'Such as 1d20+5.',
  'formula.add': 'Add',
  'formula.badName': 'The name must be one word that does not read as dice.',

  // Formula errors
  'error.empty': 'The formula is empty.',
  'error.unmatchedClose': 'Unmatched ")".',
  'error.unexpected': 'Unexpected "{char}" at position {pos}.',
  'error.endsEarly': 'The formula ends too early.',
  'error.missingClose': 'Missing ")".',
  'error.wholeDice': 'The number of dice must be a whole number.',
  'error.tooLarge': '{number} is too large.',
  'error.modifiersRegular': 'Modifiers only work on regular dice, not on percent or stunt dice.',
  'error.conditionsRegular': 'Conditions only work on regular dice, not on percent or stunt dice.',
  'error.unknownModifier': 'Unknown modifier "{name}" at position {pos}.',
  'error.stuntOne': 'Stunt dice are rolled one at a time: write 1dS.',
  'error.missingBracket': 'Missing "]".',
  'error.facesShape': 'Faces "[{inside}]" should look like [3,5], [3-5] or [1,3,5].',
  'error.unknownCondition': 'Unknown condition at position {pos}.',
  'error.conditionNumber': 'The condition "{condition}" needs a number.',
  'error.divZero': 'Division by zero.',
  'error.unknownPart': 'Unknown formula part.',
  'error.unknownName': '"{name}" is not a saved formula or a number field of this note.',
  'error.selfRef': '"{name}" refers to itself.',
  'error.savedFormula': 'Saved formula "{name}": {message}',
  'error.tooManyDice': 'That is more than {max} dice.',
  'result.stuntPoints': '{points} Stunt Points',
} as const;

export default en;
