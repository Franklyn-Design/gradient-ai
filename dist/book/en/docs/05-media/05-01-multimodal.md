# Chapter 16 · The sentence nobody said: seeing pictures and transcribing speech

Part V is optional. If you use your phone to transcribe recordings, stay for the five-second pause experiment in this chapter. If your immediate question is how to test a claim that a new product can reason, you can pick up the thread in Part VI.

## Where did that extra sentence come from?

Imagine you're about to send your colleagues the transcript of a project meeting. The first action item reads, “Claire Winn will check the figures.” You glance at the attendance sheet. Your fictional consultant spells her name *Clare Wynne*. Listen to the recording and either spelling fits. Print a name badge and only one will do.

Read a little further. The project manager said, “Let's hold the deadline. Nos vemos el jueves. We'll bring the demo.” The transcript does something peculiar with the switch into Spanish. Further down it adds, “Thank you for watching.” You drag the playback cursor to that point. All you hear is someone turning a page. For the name, you needed a written source or the speaker's help. For the extra sentence, the check is easier: did anyone actually speak?

We invented that meeting to pose three different questions. Your own transcription tool might handle all three beautifully. Can it spell a name that has several plausible spellings? Can it preserve a switch of language? **Is there enough evidence in the audio to put an entire sentence on the page?** Once the words have been neatly punctuated, all three look equally like things a person really said.

Pictures present a similar puzzle. Photograph a plate of strawberries and ask an assistant how many there are. Give it a receipt and ask for the service charge in the last line. One task calls for counting distinct objects. The other depends on a decimal point and a few small digits. How much can you tell about what it actually saw from the polish of the reply? First, put a photograph, a recording and some text on the desk and follow each into the machine.

## How do a photograph and a sentence get onto the same desk?

You've followed the text route already. A particular [tokenizer](../../appendix/glossary.md#term-tokenizer) has a vocabulary, so a text fragment can be looked up by ID. Inside the network that ID becomes a list of numbers, or vector, that can participate in a calculation. Now replace the word *receipt* with the actual photograph on your phone. The source is already a grid of pixels with color values. Which pixel ID are you supposed to look up to find “service charge”?

One approach divides an image into patches of equal size. Arrange the color values from a patch and apply a learned transformation to produce a vector for it. Supply some information about position so the top left can be distinguished from the bottom right. Dosovitskiy and colleagues’ Vision Transformer is an example. The “16×16” in the paper's title refers to one choice of patch size in pixels. That paper uses patches for image classification. A different vision system needn't use the same size or do the same job. [The Vision Transformer paper](https://arxiv.org/abs/2010.11929)

Try looking at a strawberry through a sheet of graph paper. Its left half covers two squares. Its right side crosses a third, which catches the edge of another berry. You can't translate “one square” into “one berry.” And changing the light on the same little square changes its numerical values. A *visual token* in a system like this can be a vector of continuously varying values associated with a position. It needn't have a discrete entry in a vocabulary corresponding to the word *strawberry*.

Pick up the recording. A microphone samples a sound that varies over time, producing numbers. One approach takes short time windows and measures the strength of sound in different frequency ranges, then passes information from successive windows into a network. A syllable can stretch across many frames. A single frame can contain a voice, a page turning and the air conditioner. There needn't be an instant at which one complete word drops neatly into a single frame. Some other systems do encode audio using discrete IDs. That's a choice a designer can make.

<a id="multimodal"></a>

We call a system **[multimodal](../../appendix/glossary.md#term-multimodal)** when it can work across forms of information such as text, pictures and sound to handle a task or produce an output. A receipt photo together with “How much was the service charge?” asks the system to use the image and the question. One design first has a specialist component process visual information, then passes it to the component that writes. A speech application could transcribe an audio clip first and give its transcript to a different model. The image of a shared desk is useful for remembering that different pieces of evidence can work together. It doesn't require all inputs to use the same vocabulary or pass through precisely the same network.

## If it heard the sound, why did it misspell the name?

<a id="speech-recognition"></a>

The task of turning spoken words into written text is **[automatic speech recognition](../../appendix/glossary.md#term-speech-recognition)**, commonly abbreviated **[ASR](../../appendix/glossary.md#term-speech-recognition)**. Imagine being handed a pronunciation guide. It offers both *Clare* and *Claire* for the sound you heard. Playing a cleaner recording of that sound won't tell you which one to put on the badge. If the speaker adds “That's Clare with no i,” you have a new piece of evidence. A sound-to-spelling lookup could take you only so far.

Consider Whisper, a system whose architecture has been published. One part of the network encodes information from the recording. Another uses those audio features and the text tokens it has already produced when it assigns probabilities to the next output. After “Please give the packet to …” the sound that follows still matters. Earlier words identifying the project and a colleague may also help resolve an ambiguity. Whisper's training included segments with no speech and a corresponding no-speech signal. Other recognizers can use different architectures or handle pauses differently. [Radford and colleagues’ Whisper paper](https://proceedings.mlr.press/v202/radford23a.html)

Using the surrounding words can be enormously helpful. A colleague saying “I've sent the files” and a carpenter mentioning “the metal files” have supplied quite different contexts for the same sound. But a plausible spelling can also slide easily onto the page. A transcript that says *Claire Winn* doesn't tell you the microphone was faulty, let alone how often *Wynne* appeared in the model's training material. When the recording doesn't supply a spelling, an attendance list or confirmation from the person concerned is the missing evidence.

Changing languages creates a different test. If the system writes “See you Thursday” for “Nos vemos el jueves,” it may have preserved the meaning rather well. If the remit was a verbatim transcript, you'd still mark a difference. Check whether the selected task was transcription, translation or a cleaned-up meeting summary. A product that first translates or polishes its output hasn't given you a clean measurement of verbatim transcription. And a single error on a specialist term can't establish what it can do across an entire language.

It feels stranger to encounter a sentence where nobody spoke. In a 2024 study, Koenecke and colleagues compared audio with Whisper transcripts and documented additions unsupported by the recordings. In the material they examined, a higher share of non-vocal time was associated with this problem. That matters for speakers who pause for longer stretches. It doesn't give us a rule that five seconds of silence must produce an extra sentence. Nor could one occurrence of “Thank you for watching” identify the particular caption or video that taught a model to say it. [The *Careless Whisper* study](https://doi.org/10.1145/3630106.3658996)

When a transcript reads a little too smoothly, a practical move is to play a few seconds on either side of the line. The wrong spelling of a name is a substitution. A missing *don't* is an omission. An extra sentence during a pause is an insertion. All three may need correction, but you look for different evidence: a source for the spelling, the word that was left out, or the stretch of audio that supposedly supports the added words.

## Nine dots and a row of small digits

You can set the answer down on paper before letting a vision model take a guess. We made three square images with white backgrounds. The first has nine black circles arranged in three rows of three. The others both say 5728, centered on the same canvas in the same font. We changed the font size from 12 to 72. The question for each digit image was identical, so we didn't change both size and wording at once.

![The three inputs in order: nine black dots, 5728 in size 12, and 5728 in size 72](vision-inputs.png)

| Input (384×384 pixels) | Exact question | Reference | Model reply |
|---|---|---|---|
| Nine circles in a 3×3 grid | How many black circles are there? Answer with a number only. | 9 | 7 |
| Four centered digits, font size 12 | Read the four digits. Answer with the digits only. | 5728 | 5728 |
| Four centered digits, font size 72 | Read the four digits. Answer with the digits only. | 5728 | 5728 |

Measured on December 5, 2026 UTC with the publicly available SmolVLM-256M-Instruct. We used a pinned revision, its single-turn image-and-text template and its published image-processing settings. On [CPU](../../appendix/glossary.md#term-cpu) we chose the highest-scoring token at each step, allowing up to 12 new tokens. The table omits the leading space in each reply. The dots had clear outlines and it counted seven. It read both sizes of digits correctly. We kept the latter result instead of hunting for a smaller label that would produce the failure someone might have expected. [Model and configuration used](https://huggingface.co/HuggingFaceTB/SmolVLM-256M-Instruct/tree/d039ab0d4b9311b617e8ffec1d06c8464364aeb3)

That's a much more specific question than “Can it see?” The circles test a count. The number requires all four digits to match. A correct answer on a particular image with a particular question doesn't establish whether the model can read your folded receipt. Even a result that improves with larger type won't identify an internal square responsible for recognizing a digit. Image processing, resizing and the production of the text reply can all affect what happens.

Now set a test of your own. Count nine coins by hand and photograph them with the camera and lighting fixed. Keep the same nine coins and camera position. Move two coins so their edges overlap slightly and take a second picture. Ask about each, “How many coins can you distinguish? Point out any uncertainties.” Write down the known count, which outlines are visible, and the answer. If the overlap makes the count genuinely indeterminate to a person with only the second photograph, mark “insufficient evidence here.” Knowing how many coins you placed doesn't put more evidence in the image. With a receipt, ask for the exact amount and compare it with the original. A reply to two decimal places can sound precise even when a digit is wrong.

## Leave a five-second pause for the transcriber

<a id="try-transcription"></a>

You can use your own voice and fictional names. You don't need colleagues' recordings or a real meeting. Make a reference script and decide beforehand how the invented name is spelled. Here's one you can borrow:

> Clare Wynne will check the figures at nine. Let's hold the deadline. Nos vemos el jueves. We'll bring the demo. [Pause five seconds.] Okay, that's all for today.

1. Read the lines once at a comfortable pace. Actually pause at the brackets. **Don't read the stage direction aloud.** Play the recording back. If you missed a word or changed a line, correct the reference to match what you said. Keep a separate note of your intended spelling.
2. Give the very same recording to two tools that can transcribe it. If you have one tool, use it and compare with your reference. Note the product, date, language settings and whether you enabled a name list, translation or cleanup. Recording a fresh take for the second tool would change the input, even the exact length of the pause.
3. Make four columns on paper: *spelling of the name*, *words in the other language*, *text during the pause*, and *closing sentence*. With timestamps, note seconds. Without them, find the pause between *demo* and *Okay*. Mark substitutions, omissions and insertions separately. Both tools getting a part right, no text appearing in the pause, or multiple spellings equally consistent with the audio are all possible observations.
4. To test the pause separately, make a copy and **shorten only that pause**, preserving the rest of the original audio. Transcribe the copy with the same tool and settings. The earlier comparison changed the tool while keeping the recording fixed. This one changes the duration of a pause in one tool. A single difference still leaves open the mechanism that produced it.

Whether the transcriber filled the silence or left it alone, you have the evidence on hand. An audio model can use context to resolve an ambiguity, and an image representation can carry clues from different parts of a photograph. Both can yield an answer that reads beautifully when a detail has gone astray. In the next chapter we turn the direction around. This time, instead of asking what's in a picture, you'll supply just the words “an orange cat basking on a windowsill.” Where could that picture come from?

[Contents](../../README.md) · [Glossary](../../appendix/glossary.md) · [← Previous](../04-information/04-04-tools.md) · [Next →](05-02-image-generation.md)
