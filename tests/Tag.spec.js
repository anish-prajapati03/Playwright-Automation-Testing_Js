import test from '@playwright/test'

test('Test1@sanity', async ({ page }) => {
    console.log("Test1 is Execute");

})
test('Test2@reg', async ({ page }) => {
    console.log("Test2 is Execute");

})
test('Test3@reg', async ({ page }) => {
    console.log("Test3 is Execute");

})
test('Test4@sanity@reg', async ({ page }) => {
    console.log("Test4 is Execute");

})

//npx playwright test tests/Tag.spec.js --project chromium --grep @sanity@
// npx playwright test tests/Tag.spec.js --project chromium --grep @sanity@reg
// npx playwright test tests/Tag.spec.js --project chromium --grep @reg
// npx playwright test tests/Tag.spec.js --project chromium --grep @sanity --grep-invert @reg   --> Execute all the sanity but not reg test!!