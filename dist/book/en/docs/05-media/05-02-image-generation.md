# Chapter 17 · How a picture can grow out of noise

## Which way should the cat be facing?

Make a picture in your head: “An orange cat basking on a windowsill.”

Is your cat sitting up or lying down? Is the window frame white or made of old wood? Does the light enter from the left or fall across a paw stretched out in front? You probably already have answers to several of those questions. I didn't specify any of them. Even if everyone sticks faithfully to the prompt, that windowsill has room for thousands of compositions.

Something similar can happen when you press Generate twice without changing a word. You might get a cat asleep on its side and another gazing out the window. Both fit, yet very little in the two pictures lines up. Those are imagined pictures to pose a question. For our actual, inspectable sequence of intermediate frames later in the chapter, we'll use two shapes that are easier to recognize.

<a id="image-generation"></a>

The task of computing a picture, perhaps guided by text, a reference image or some other condition, is **[image generation](../../appendix/glossary.md#term-image-generation)**. In Chapter 2 a [language model](../../appendix/glossary.md#term-language-model) could write different answers to one question because it sampled from possible continuations. A drawing prompt leaves a great many details open, so a model can also make different choices among pictures that suit it. But a picture is a rather different object from a sentence. Does the model start with an ear in the top left and shop around for whiskers to match? Let's go back to training and follow a method researchers have actually used.

## Why spoil a perfectly good photograph to teach a model to draw?

Lay a clear photograph of an orange cat on the desk. A program mixes random variation into it, making some pixel values brighter and others darker. At first you can easily pick out the cat and the window frame. Reduce the share of the original signal and increase the share of noise, and the picture eventually looks much like static. *Mix* here describes an operation on numbers. It isn't quite like covering the print with perforated paper. You can't pick out a bright speck with your fingernail and find the original whisker underneath.

Now use that operation to set an exercise. Take a training image, choose a noise level at random and mix in random noise whose values you know. Give a network the perturbed picture and the noise level and ask it to estimate the noise that went in. You made the exercise, so you have a target against which to mark its estimate. When the estimate is off, adjust the parameters from the error, as in Chapter 6. You can create a training example directly at the chosen noise level. There's no need to show the network a movie of every training picture getting noisier frame by frame.

<a id="diffusion-model"></a>

A **[diffusion model](../../appendix/glossary.md#term-diffusion-model)** uses a gradual noising process as the basis for learning updates from noisier states toward the data. Run a corresponding reverse process and you can generate samples. In a 2020 paper, Ho and colleagues demonstrated a way to train such a model to estimate noise, as in the exercise above. Keep the two desks straight: **on the training desk there's an original, so you can construct a target. On the generation desk no particular original has been picked for recovery.** [Ho and colleagues on denoising diffusion](https://arxiv.org/abs/2006.11239)

A text instruction adds a condition to the exercise. In training a text-to-image system on captioned images, the model can use both features of the image and information from a caption such as “orange cat on a windowsill” when learning its updates. At generation time the words are still available, but the image state can begin with a fresh draw of noise. Calculate the next state, use that state as the starting point for the following update, and continue. The same description keeps providing guidance. There's no single answer in the words to where exactly a stripe should turn on the cat's back.

Does every step of a high-resolution generation have to operate directly on millions of colored pixels? One practical route encodes images into a much smaller internal representation, carries out the diffusion process there, then decodes a viewable picture. Rombach and colleagues demonstrated that approach, including ways to supply text and other conditions. This is also a reason to read the caption on any demonstration that offers *intermediate frames*. Is it displaying the noisy state itself? An estimate at that step of what the clean image will be? A decoded view of an internal representation? All three can yield an interesting animation, but the pictures have different meanings. [Rombach and colleagues on latent diffusion](https://arxiv.org/abs/2112.10752)

## Why does changing the start change the result?

The words *orange cat* are identical on two runs. But if they start from different random values, the second step already has a different noisy state to work with. Subsequent steps can take different paths. Some sampling methods also draw fresh random numbers later in the process. Compare this with Chapter 2. In each case there are many possible outcomes and a way of drawing samples. For text we watched which token came next. For diffusion we follow changes to the numerical representation of an entire picture.

<a id="random-seed"></a>

Computers have methods for producing sequences of numbers that behave like random draws but can be played out again from the same initial setup. A number used to initialize such a generator is a **[random seed](../../appendix/glossary.md#term-random-seed)**. Write the seed 7 on a card. It doesn't contain a cat or specify that light should enter from the left. It tells a particular procedure where to start its series of draws. A new seed may yield a new path. It needn't change the species, the pose or even the category of shape in the final image.

To reproduce an image, record the model files, prompt, dimensions, sampler, steps and software environment along with the seed. Some computations can vary across devices or software versions. Some services don't expose all the sources of randomness. “Seed 7” is a valuable part of a record, but it is a rather incomplete address for a picture. [The Diffusers reproducibility guide](https://huggingface.co/docs/diffusers/using-diffusers/reusing_seeds)

There’s one more boundary to mark. You've followed a published route for generating pictures. Other methods can sit behind the same text box and button. The original DALL·E work by Ramesh and colleagues represented images with discrete codes and generated sequences of image codes conditioned on text. That's closer to the continuation process in Part I. Flow matching offers another training approach, learning how to move samples along continuous paths. To describe how a particular product draws, find out what its developers have documented. An orange cat on a screen won't identify its route. [Text-to-image generation with image codes](https://arxiv.org/abs/2102.12092) · [The original flow matching study](https://arxiv.org/abs/2210.02747)

## Put your finger on a step and watch a ring take shape

For a closer look at individual steps, put away the big color photographs. Here we have a 16×16 grayscale canvas and only 54 possible clean images: round rings and square rings of different sizes and in different positions. This exercise doesn't read the cat prompt, and there was no [neural network](../../appendix/glossary.md#term-neural-network) to train. With so few clean possibilities, a small program can use the current noisy pixels to recalculate the [probability](../../appendix/glossary.md#term-probability) of each candidate directly. It draws a candidate, then uses that candidate and the current state to draw the next state. The final step settles the clean image.

Each run has 16 reverse updates and hence 17 frames. Step 0 starts from grayscale noise. Step 1 shows the state after one update, and step 16 shows the endpoint. The intermediate frames are the noisy pixel states that were actually computed, converted to grayscale for display. The calculation was done in advance. Each time you move the slider one place to the right, you're seeing one more step of an existing run.

<a id="try-denoising"></a>

![Actual runs for seeds 7 and 2, with steps 0, 4, 8 and 16 in each row. The final column shows a round ring and a square ring.](denoising-steps.png)

Try it on paper first. The first row is seed 7 and the second is seed 2. The columns from left to right are steps 0, 4, 8 and 16. Cover the right half with a piece of paper. From the leftmost column alone, which row will end up round? How confident are you? Move over to step 4 and write just “looks round,” “looks square” or “can't tell yet.” Uncover the remaining columns. People needn't recognize an outline at the same step.

On the web page, select seed 7 and set the slider to step 4. Note what you see and the number the panel gives for a round ring. Stay on the same step and switch to seed 2, then follow that seed to the end. Finally, press “Return to step 0.” Which seed did that preserve? Here are the measurements from the two runs, including values you can check without the controls.

| Seed | Round-ring [probability](../../appendix/glossary.md#term-probability) at step 0 | Round-ring [probability](../../appendix/glossary.md#term-probability) at step 4 | Actual final shape at step 16 |
|---|---|---|---|
| 7 | 50.7% | 74.9% | Round ring |
| 2 | 50.4% | 3.0% | Square ring |

What does 74.9% at step 4 mean? Given the current pixel values before rounding for display and the 54 possible clean images, add up the probabilities of all the round-ring candidates. That's the number in the panel. It says nothing about the picture being 74.9% finished, or three quarters of its pixels belonging to a circle. You can also try seed 42, which ends with another round ring. Two paths can end in the same class of shape.

Switch back to seed 7 and the same frame reappears. That shows you can replay the saved record. To test whether the numerical program can reproduce a run, start a separate calculation with the same implementation, environment and seed, then compare the frames. And replaying either row of geometric figures tells us very little about whether a commercial system that draws cats remembered a training photograph. Knowing what you actually examined is much of the value of a small experiment.

## Did it paste together that orange cat from pictures on the web?

Return to the question we started with. Once trained, a diffusion generator can take its learned parameters, the description and random numbers and calculate a series of updates leading to an image. The algorithm doesn't require a web search for a cat's head, a pane of glass and a patch of sunlight at each step. An application may additionally offer a reference image, retrieval or editing tools. Those are real inputs to account for when a particular application uses them. One generation method can't supply an ingredient list for every product.

Could a system nevertheless reproduce an image from training, exactly or nearly so? Remember the passages of text in Chapter 9. We have evidence about pictures too. In 2023 Carlini and colleagues studied particular diffusion systems and identified generated results that matched individual training images under their experimental conditions. That's a finding to take seriously. It establishes that reproduction can happen. It doesn't provide a universal [probability](../../appendix/glossary.md#term-probability) of reproducing a particular photograph when someone casually enters “orange cat.” [Carlini and colleagues’ study](https://www.usenix.org/conference/usenixsecurity23/presentation/carlini)

When a result looks like a familiar work, take the question apart. Do they share a subject or style? Do the subject, background, composition and local details match one by one? Can you examine the original, the conditions under which the result was produced and reliable records of its source? That's a better starting point than an impression that it looks like a collage. Whether a particular use has permission or infringes rights in a particular work calls for the relevant facts and applicable law. Watching the denoising steps won't decide it.

Video adds the problem of keeping action consistent from one frame to the next. Speech synthesis has to organize sounds over time. Both admit more than one method. For now, keep three lines on your notepad: what the model did, what you actually observed, and how far that observation takes you. They'll serve us in Part VI. When a product claims it can reason or promises a sweeping improvement over its rivals, what question would you give it first?

[Contents](../../README.md) · [Glossary](../../appendix/glossary.md) · [← Previous](05-01-multimodal.md)
