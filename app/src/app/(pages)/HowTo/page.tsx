export default function HowToUsePage() {
  return (
    <div className="container mx-auto py-10 px-6 bg-slate-200">
      <h1 className="text-3xl font-bold mb-6">How to Use AlgoViz</h1>
      <div className="space-y-8">
        <section>
          <h2 className="text-2xl font-semibold mb-4">Getting Started</h2>
          <p className="mb-4">
            AlgoViz is an Algorithm Visualizer. It shows how 10 sorting
            algorithms work, one step at a time, on numbers that you choose.
            An Online IDE and an AI tutor are planned for later phases of the
            project.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">
            Using the Algorithm Visualizer
          </h2>
          <ol className="list-decimal list-inside space-y-2">
            <li>
              <strong>Choose an algorithm:</strong> Open the Algorithm Selector,
              search by name if you like, and click a card.
            </li>
            <li>
              <strong>Add some numbers:</strong> Click{" "}
              <strong>Generate New Array</strong> and enter how many numbers you
              want (1 to 250), or click <strong>Enter Data</strong> and type
              your own. You can enter up to 15 numbers, from 0 to 99, and you
              need at least 2. Only digits are accepted.
            </li>
            <li>
              <strong>Pick a speed:</strong> Move the Speed slider before you
              start. It is locked while an algorithm is running. The far right
              (1.00x) is the fastest and the far left (0.00x) is the slowest.
            </li>
            <li>
              <strong>Run it:</strong> Click <strong>Sort Array</strong> or{" "}
              <strong>Play</strong> to start. Click <strong>Pause</strong> to
              stop, then <strong>Play</strong> to carry on from the same place.
              <strong> Clear Array</strong> removes the numbers so you can start
              again.
            </li>
            <li>
              <strong>Follow what happens:</strong> The Bar Chart shows the
              numbers as bars whose colours change as they are compared and
              swapped. The Steps Viewer writes down each step in plain words.
            </li>
            <li>
              <strong>Learn more:</strong> Below the visualization you will find
              how the algorithm works, its complexity, and its code in Python,
              Java, C, C++, C# and JavaScript.
            </li>
          </ol>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">
            Frequently Asked Questions (FAQ)
          </h2>
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-medium">
                1. Which algorithms are available?
              </h3>
              <p>
                Ten sorting algorithms: Bubble, Selection, Insertion, Shell,
                Cycle, Merge (Top-Down and Bottom-Up), Quick, Heap and Radix
                Sort.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-medium">
                2. Can I use my own numbers?
              </h3>
              <p>
                Yes. Click Enter Data and type up to 15 numbers between 0 and
                99. If you type a letter or symbol, a message tells you that only
                numbers are allowed.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-medium">
                3. Why can I not change the speed while it is sorting?
              </h3>
              <p>
                The speed is fixed once a run starts. Pause is the way to stop
                midway. To use a different speed, set it before you press Play.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-medium">
                4. What do the bar colours mean?
              </h3>
              <p>
                A legend under the bar chart explains each colour, such as the
                pivot, the left and right positions, a comparison and a swap.
              </p>
            </div>
          </div>
          <hr className="my-4" />
          <p className="mt-4 text-gray-600">
            More features, including an Online IDE and an AI tutor, are planned
            for later.
          </p>
        </section>
      </div>
    </div>
  );
}