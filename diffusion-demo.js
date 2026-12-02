function drawBicycle(ctx) {
  ctx.fillStyle = "#efede6";
  ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  ctx.strokeStyle = "#363a40";
  ctx.lineWidth = 2.5;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  for (const wheelX of [53, 138]) {
    ctx.beginPath();
    ctx.arc(wheelX, 70, 21, 0, 2 * Math.PI);
    ctx.stroke();
  }

  ctx.beginPath();
  ctx.moveTo(72, 39);
  ctx.lineTo(91, 70);
  ctx.moveTo(63, 38);
  ctx.lineTo(76, 38);
  ctx.moveTo(138, 70);
  ctx.lineTo(120, 32);
  ctx.lineTo(132, 32);
  ctx.stroke();

  ctx.strokeStyle = "#a42e35";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(53, 70);
  ctx.lineTo(76, 46);
  ctx.lineTo(125, 43);
  ctx.lineTo(91, 70);
  ctx.closePath();
  ctx.stroke();
}

function initializeDiffusionDemo() {
  const demo = document.querySelector("#forward-diffusion");
  const slider = demo.querySelector("input");
  const output = demo.querySelector("output");
  const canvas = demo.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  drawBicycle(ctx);
  const clean = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const frame = ctx.createImageData(canvas.width, canvas.height);

  // Sample Gaussian noise once so moving the slider changes only its weight.
  const noise = Float32Array.from({ length: canvas.width * canvas.height }, () => {
    const radius = Math.sqrt(-2 * Math.log(1 - Math.random()));
    return radius * Math.cos(2 * Math.PI * Math.random());
  });

  function renderNoise() {
    const percent = slider.valueAsNumber;
    const noiseVariance = percent / 100;
    const signalWeight = Math.sqrt(1 - noiseVariance);
    const noiseWeight = Math.sqrt(noiseVariance);

    for (let pixel = 0; pixel < noise.length; pixel++) {
      const start = 4 * pixel;
      for (let channel = 0; channel < 3; channel++) {
        const index = start + channel;
        const signal = clean.data[index] / 127.5 - 1;
        const mixed = signalWeight * signal + noiseWeight * noise[pixel];
        frame.data[index] = (mixed + 1) * 127.5;
      }
      frame.data[start + 3] = 255;
    }

    ctx.putImageData(frame, 0, 0);
    output.value = `${percent}%`;
    slider.setAttribute("aria-valuetext", `${percent}% noise variance weight`);
    canvas.setAttribute("aria-label", `Bicycle illustration at ${percent}% noise variance weight`);
  }

  slider.addEventListener("input", renderNoise);
  renderNoise();
  demo.hidden = false;
}

initializeDiffusionDemo();
