class Grade {
    #subject;
    #score;
    #isPassed;

    constructor(subject = "", score = 0, isPassed = false) {
        this.#subject = subject;
        this.#score = score;
        this.#isPassed = isPassed;
    }

    get subject() {
        return this.#subject;
    }

    set subject(value) {
        if (typeof value === 'string') {
            this.#subject = value;
        } else {
            console.error('Subject must be a string');
        }
    }

    get score() {
        return this.#score;
    }

    set score(value) {
        if (typeof value === 'number' && value >= 0 && value <= 100) {
            this.#score = value;
            this.#updatePassStatus();
        } else {
            console.error('Score must be a number between 0 and 100');
        }
    }

    get isPassed() {
        return this.#isPassed;
    }

    set isPassed(value) {
        if (typeof value === 'boolean') {
            this.#isPassed = value;
        } else {
            console.error('isPassed must be a boolean');
        }
    }

    #updatePassStatus() {
        this.#isPassed = this.#score >= 60;
    }

    show() {
        console.log(`Subject: ${this.#subject}`);
        console.log(`Score: ${this.#score}`);
        console.log(`Passed: ${this.#isPassed}`);
    }

    delete() {
        Object.keys(this).forEach(key => {
            delete this[key];
        });
        console.log('Grade instance deleted');
    }

    copy() {
        return this;
    }

    static clone(instance) {
        return new Grade(instance.#subject, instance.#score, instance.#isPassed);
    }
}