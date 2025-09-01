import React from 'react';
import { expect } from 'chai';
import { render } from '@testing-library/react';

import KeyboardShortcutRow from '../../src/components/KeyboardShortcutRow';

describe('KeyboardShortcutRow', () => {
  it('is an li', () => {
    const { container } = render(
      <KeyboardShortcutRow
        unicode="foo"
        label="bar"
        action="baz"
      />,
    );
    expect(container.firstChild.tagName.toLowerCase()).to.equal('li');
  });
});
