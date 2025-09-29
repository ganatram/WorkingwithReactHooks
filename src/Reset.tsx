//reset without memo
/* type Props = {
  onClick: () => void;
};

export function Reset({ onClick }: Props) {
  console.log('render Reset');

  return <button onClick={onClick}>Reset</button>;
}
 */

import { memo } from 'react';

type Props = {
  ResetProp: () => void;
};
export const Reset = memo(({ ResetProp }: Props) => {
  console.log('Reset component invoked');
  return <button onClick={ResetProp}>Reset</button>;
});

Reset.displayName = 'Reset Component';
