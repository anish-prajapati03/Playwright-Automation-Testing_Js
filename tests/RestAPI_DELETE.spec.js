import { test, expect } from '@playwright/test'

test("Delete Post", async ({ request }) => {
    const response = await request.delete('https://jsonplaceholder.typicode.com/posts/1')

    expect(response.status()).toBe(200);
})