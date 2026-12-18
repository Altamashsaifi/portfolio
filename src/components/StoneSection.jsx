import React from 'react';

const STONE_PARAGRAPHS = [
  'Idk how to start or put up with this but now I feel exhausting and overwhelming to even talk to you, think of me as a coward or whatever you can think and before starting any of this I just wanna say that I’ve always put maximum effort for you not just for anything I wanted in return but I thought that you are worth putting efforts and I’m not just saying this express it or pointing it out but you deserved every ounce of it but unfortunately I couldn’t be the friend who could’ve stand with you in every situation I tried but seems to be failed that’s why I’m here but it really hurts that you thought I leaved you when you needed me but I tried with every last of my bit although I won’t my mind you for this because I didn’t try my best with you but I was busy filling the pit below me, sometime we should realise we really are on our own best advice to get out of it can only be given by one to self, yk I never had clarity or still hadn’t while talking to you or giving you any advice I mean what advise I myself won’t even take my advice, for me your definition is the friend people yearn to have and its my foolishness to mess it up.',
  'I still remember the day 6th march 2024 that day like sunshine for me in the storm I feel that day like an apricity on me that was a day of our fine arts exam and we talked for a whole day throughout the morning the exam the evening and whole night and I know I’ll never experience anything like this again because it was something and some things can replicate, trust me I really wanted to be there with you whenever you needed me but couldn’t even once ,and its my incompetency, indeed a true friend is the one that stand with you in the rain when they have choice to be dry.',
  'And you know I laughed in a disappointment when you said that I was laughing on your situation that I couldn’t even establish a bit of trust that it will be the last thing I’d do from my grave, was I that bad in a friendship because I was thinking that I’m doing everything right and failed to interpret your definition of upholding friendship, I wish I could be ever as good friend as you were to me and one thing I wanna complain to you that never establish this kind of relationship where next person have to think hundred times before speaking, choosing words carefully.',
  'This year is about to end and you were the best thing ever happened to me over these year you are the friend with I could even cry cuz I won’t even cry in front of my mother, you were the yellow for me the person I wanted to cherish and perish for my whole life but its destiny there so much I wanna talk to you about and I will but you won’t hear.',
  'I don’t even have the will to even wish for getting things better because the contradiction between I failed you or you failed me is bigger than my threshold I just wanna wish you all the best.'
];

export function StoneSection() {
  return (
    <article className="stone-page">
      <section className="about-block">
        <h1 className="section-title">Stone</h1>
        <div className="stone-body">
          {STONE_PARAGRAPHS.map((paragraph, index) => (
            <p key={index} className="about-prose stone-paragraph">
              {paragraph}
            </p>
          ))}
          <p className="stone-signature">Altamash</p>
        </div>
      </section>
    </article>
  );
}

export default StoneSection;
