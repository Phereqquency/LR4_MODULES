import { Grade } from './grade.js';

class ExamGrade extends Grade {
    #isCarbonated;

    constructor(subject = "", score = 0, isPassed = false, isCarbonated = false) {
        super(subject, score, isPassed);
        this.#isCarbonated = isCarbonated;
    }

    get isCarbonated() {
        return this.#isCarbonated;
    }

    set isCarbonated(value) {
        if (typeof value === 'boolean') {
            this.#isCarbonated = value;
        } else {
            console.error('isCarbonated must be a boolean');
        }
    }

    show() {
        console.log(`Subject: ${this.subject}`);
        console.log(`Score: ${this.score}`);
        console.log(`Passed: ${this.isPassed}`);
        console.log(`Carbonated: ${this.#isCarbonated}`);
    }

    delete() {
        Object.keys(this).forEach(key => {
            delete this[key];
        });
        console.log('ExamGrade instance deleted');
    }

    copy() {
        return this;
    }

    static clone(instance) {
        return new ExamGrade(
            instance.subject,
            instance.score,
            instance.isPassed,
            instance.isCarbonated
        );
    }
}

export { ExamGrade };