/**
 * const runner = new Runner()
 * runner.run(collection, options, (err, run) => {
 *  if (err) {
 *      throw err
 *  }
 *
 *  run.start({
 *      assertion(){}
 *      start(){}
 *      beforeIteration(){}
 *      ...
 *  })
 * })
 */

export class Runner {
  constructor(options) {
    this.options = options;
  }

  run(collection, opts, cb) {
    const finallyOpts = this.prepareRunConfig(opts);
    //
    cb(null, new Run({}));
  }

  prepareRunConfig() {
    //
  }
}

const waterFall = {
  init() {
    console.log("waterfall init");
  },
};

class Run {
  constructor() {}

  start(cbs) {
    // const allInit =
    console.log("start", cbs);
  }
}

// Run.commands =
