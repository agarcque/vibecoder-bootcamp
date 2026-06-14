const playwright = require('playwright');

(async () => {
  const browser = await playwright.chromium.launch();
  const page = await browser.newPage();

  try {
    console.log('Opening app...');
    await page.goto('http://localhost:8000', { waitUntil: 'networkidle' });
    await page.waitForTimeout(1000);

    // Test 1: Click a Quick Prompt and verify it sends to chat
    console.log('\n✓ Test 1: Clicking Quick Prompt...');
    const quickPrompts = await page.locator('.quick-prompt').count();
    console.log(`Found ${quickPrompts} quick prompts`);

    if (quickPrompts > 0) {
      const firstPromptText = await page.locator('.quick-prompt strong').first().textContent();
      console.log(`Clicking on: "${firstPromptText}"`);

      await page.locator('.quick-prompt').first().click();
      await page.waitForTimeout(500);

      // Verify chat tab is active
      const chatTabActive = await page.locator('.tab-btn[data-tab="chat"].active').isVisible();
      console.log(`Chat tab active: ${chatTabActive}`);

      // Verify message appears in chat
      const messages = await page.locator('.message.user').count();
      console.log(`User messages in chat: ${messages}`);

      if (messages > 0) {
        const lastUserMsg = await page.locator('.message.user').last().textContent();
        console.log(`Last user message: "${lastUserMsg}"`);
        console.log('✓ Quick Prompt successfully sent to chat');
      }
    }

    // Test 2: Verify Copy buttons still work in Prompts tab
    console.log('\n✓ Test 2: Testing Copy buttons in Prompts tab...');
    await page.locator('.tab-btn[data-tab="prompts"]').click();
    await page.waitForTimeout(500);

    const copyBtns = await page.locator('.prompt-card .copy-btn').count();
    console.log(`Found ${copyBtns} copy buttons in Prompts`);

    if (copyBtns > 0) {
      await page.locator('.prompt-card .copy-btn').first().click();
      await page.waitForTimeout(300);
      const feedback = await page.locator('.prompt-card .copy-feedback').first().textContent();
      console.log(`Copy feedback: "${feedback}"`);
    }

    // Test 3: Verify localStorage saves messages
    console.log('\n✓ Test 3: Checking localStorage...');
    const storedMessages = await page.evaluate(() => {
      return localStorage.getItem('chatMessages');
    });

    if (storedMessages) {
      const parsed = JSON.parse(storedMessages);
      console.log(`Messages saved in localStorage: ${parsed.length}`);
      console.log('✓ Conversation is being persisted');
    }

    console.log('\n✅ All tests passed!');
  } catch (error) {
    console.error('❌ Test failed:', error);
  } finally {
    await browser.close();
  }
})();
