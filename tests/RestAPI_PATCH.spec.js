import { test, expect } from '@playwright/test'

test("Partial Update", async ({ request }) => {

    const response = await request.patch('https://jsonplaceholder.typicode.com/posts/1', {

        headers: {
            'Content-type': 'application/json; charset=UTF-8',
        },
        data: {
            title: 'foo',
        }
    });
    expect(response.status()).toBe(200);

    const resData = await response.json();

    expect(resData.title).toBe('foo')


})