export const interviewScenarios = [
    { 
        id: 1, 
        title: 'React & Frontend Architecture', 
        description: 'Deep dive into virtual DOM, reconciliation, and state management.',
        questions: [
            { id: 101, text: 'Explain the React Fiber reconciler and why it matters for concurrency.', keywords: ['fiber', 'reconciler', 'concurrent', 'rendering', 'priority', 'interruptible'] },
            { id: 102, text: 'How do hooks leverage the execution context to preserve state?', keywords: ['context', 'execution', 'fiber', 'state', 'hooks', 'linked list', 'order'] }
        ]
    },
    { 
        id: 2, 
        title: 'Node.js & Backend Systems', 
        description: 'Scalability, Event Loop, and Asynchronous patterns.',
        questions: [
            { id: 201, text: 'Explain the event loop phases and how worker threads complement it.', keywords: ['event loop', 'worker threads', 'async', 'non-blocking', 'libuv', 'phases', 'v8'] },
            { id: 202, text: 'How would you architect a distributed lock system at scale?', keywords: ['redis', 'lock', 'distlock', 'distributed', 'concurrency', 'redlock', 'quorum'] }
        ]
    },
    { 
        id: 3, 
        title: 'System Design & Scalability', 
        description: 'Microservices, Caching, and Fault Tolerance.',
        questions: [
            { id: 301, text: 'How do you ensure consistency in a microservices environment?', keywords: ['consistency', 'acid', 'base', 'saga', 'two-phase commit', 'idempotency', 'eventual'] },
            { id: 302, text: 'Describe the CAP theorem and its implications on distributed databases.', keywords: ['cap', 'consistency', 'availability', 'partition', 'nosql', 'tradeoff'] }
        ]
    }
];
