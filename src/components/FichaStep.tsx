import { showT3, toggleT1 } from '../survey/flow';
import { T1, T2, T3_DESTINO, T3_RANGE, T4 } from '../survey/schema';
import type { PainAnswers, PainCode, StepErrors } from '../survey/types';
import { ChoiceList } from './ChoiceList';
import { ScaleInput } from './ScaleInput';

interface Props {
  code: PainCode;
  value: PainAnswers;
  errors: StepErrors;
  update: (patch: PainAnswers) => void;
}

const one = (v?: string) => (v ? [v] : []);

export function FichaStep({ code, value, errors, update }: Props) {
  return (
    <>
      <ChoiceList
        name={`${code}-t1`}
        question={T1}
        selected={value.t1 ?? []}
        onToggle={(id) => update({ t1: toggleT1(value.t1 ?? [], id) })}
        otherValue={value.t1Other}
        onOther={(t1Other) => update({ t1Other })}
        error={errors.t1}
        otherError={errors.t1Other}
      />
      <ChoiceList
        name={`${code}-t2`}
        question={T2}
        layout="chips"
        selected={one(value.t2)}
        onToggle={(t2) => update({ t2 })}
        onOther={() => {}}
        error={errors.t2}
      />
      {showT3(value.t2) && (
        <div className="reveal">
          <ChoiceList
            name={`${code}-t3Range`}
            question={T3_RANGE}
            layout="chips"
            selected={one(value.t3Range)}
            onToggle={(t3Range) => update({ t3Range })}
            onOther={() => {}}
            error={errors.t3Range}
          />
          <ChoiceList
            name={`${code}-t3Destino`}
            question={T3_DESTINO}
            layout="chips"
            selected={one(value.t3Destino)}
            onToggle={(t3Destino) => update({ t3Destino })}
            otherValue={value.t3DestinoOther}
            onOther={(t3DestinoOther) => update({ t3DestinoOther })}
            error={errors.t3Destino}
            otherError={errors.t3DestinoOther}
          />
        </div>
      )}
      <ScaleInput
        name={`${code}-t4`}
        question={T4}
        value={value.t4}
        error={errors.t4}
        onChange={(t4) => update({ t4 })}
      />
    </>
  );
}
