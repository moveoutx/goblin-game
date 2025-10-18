describe('Basic Test Suite', () => {
    test('should run basic tests', () => {
        expect(1 + 1).toBe(2);
        expect('hello').toBe('hello');
        expect({}).toEqual({});
    });

    test('should handle DOM operations', () => {
        document.body.innerHTML = '<div id="test">Hello</div>';
        const element = document.getElementById('test');
        expect(element.textContent).toBe('Hello');
    });

    test('should handle timers', () => {
        jest.useFakeTimers();
        let called = false;

        setTimeout(() => {
            called = true;
        }, 1000);

        jest.advanceTimersByTime(1000);
        expect(called).toBe(true);
    });
});
