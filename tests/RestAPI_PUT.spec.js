import { test, expect } from "@playwright/test"


test('Update Data', async ({ request }) => {

    const response = await request.put('https://jsonplaceholder.typicode.com/posts/1', {

        headers: {
            'Content-type': 'application/json; charset=UTF-8',
        },


        data: {
            id: 1,
            title: 'foo',
            body: 'bar',
            userId: 1,
        }

    });
    expect(response.status()).toBe(200);


    const resData = await response.json();

    expect(resData.title).toBe('foo')

})