
jest.useFakeTimers();

Object.defineProperty(global, 'HTMLMediaElement', {
    writable: true,
    value: {
        prototype: {
            pause: jest.fn(),
            play: jest.fn(),
        },
    },
});

global.requestAnimationFrame = (cb) => {
    setTimeout(cb, 0);
};

global.URL.createObjectURL = jest.fn();