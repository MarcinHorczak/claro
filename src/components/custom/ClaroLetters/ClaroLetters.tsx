interface ClaroLettersProps {
  letterIndex: number;
}

const CLARO = "CLARO";

export const ClaroLetters = ({ letterIndex }: ClaroLettersProps) => (
  <span className="claro-letters" aria-hidden="true">
    {CLARO.split("").map((letter, index) => (
      <span
        key={letter}
        className={index === letterIndex ? "claro-letter-active" : undefined}
      >
        {letter}
      </span>
    ))}
  </span>
);
