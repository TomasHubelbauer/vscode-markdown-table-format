//
// Note: This example test is leveraging the Mocha test framework.
// Please refer to their documentation on https://mochajs.org/ for help.
//

// The module 'assert' provides assertion methods from node
import * as assert from 'assert';

// You can import and use all API from the 'vscode' module
// as well as import your extension to test it
import * as vscode from 'vscode';
// import * as myExtension from '../extension';

// Defines a Mocha test suite to group tests of similar kind together
suite("Extension Tests", function () {

    test('keeps escaped pipes in the same cell', async function () {
        const content = '| a\\|b | c |\n|---|---|\n| 1 | x\\|y |';
        const doc = await vscode.workspace.openTextDocument({ language: 'markdown', content });
        const edits = await vscode.commands.executeCommand<vscode.TextEdit[]>(
            'vscode.executeFormatDocumentProvider', doc.uri, { tabSize: 4, insertSpaces: true }
        );
        assert.ok(edits);
        assert.equal(edits![0].newText, '| a\\|b | c    |\n|------|------|\n| 1    | x\\|y |\n');
    });

    // Defines a Mocha unit test
    test("Something 1", function() {
        assert.equal(-1, [1, 2, 3].indexOf(5));
        assert.equal(-1, [1, 2, 3].indexOf(0));
    });
});