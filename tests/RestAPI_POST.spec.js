import { test, expect } from "@playwright/test"

test("Create Data", async ({ request }) => {

    const response = await request.post('https://jsonplaceholder.typicode.com/posts', {

        headers: {
            'Content-type': 'application/json; charset=UTF-8',
        },

        data: {
            title: 'foo',
            body: 'bar',
            userId: 1,
        }
    });
    expect(response.status()).toBe(201)

    const resData = await response.json();
    expect(resData.title).toBe("foo");
})