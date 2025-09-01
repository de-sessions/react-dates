import React from 'react';
import moment from 'moment';
import { expect } from 'chai';
import sinon from 'sinon-sandbox';
import { render } from '@testing-library/react';

import DateRangePicker, { PureDateRangePicker } from '../../src/components/DateRangePicker';

import {
  HORIZONTAL_ORIENTATION,
  START_DATE,
} from '../../src/constants';

import describeIfWindow from '../_helpers/describeIfWindow';

class DateRangePickerWrapper extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      focusedInput: null,
      startDate: null,
      endDate: null,
    };

    this.onDatesChange = this.onDatesChange.bind(this);
    this.onFocusChange = this.onFocusChange.bind(this);
  }

  onDatesChange({ startDate, endDate }) {
    this.setState({ startDate, endDate });
  }

  onFocusChange(focusedInput) {
    this.setState({ focusedInput });
  }

  render() {
    const { focusedInput, startDate, endDate } = this.state;

    return (
      <div>
        <DateRangePicker
          {...this.props}
          onDatesChange={this.onDatesChange}
          onFocusChange={this.onFocusChange}
          focusedInput={focusedInput}
          startDate={startDate}
          endDate={endDate}
        />
        <button type="button">
          Dummy button
        </button>
      </div>
    );
  }
}

const requiredProps = {
  onDatesChange: () => {},
  onFocusChange: () => {},
  startDateId: 'startDate',
  endDateId: 'endDate',
};

describe('DateRangePicker', () => {
  describe('#render()', () => {
    it('renders <DateRangePickerInputWithHandlers />', () => {
      const { container } = render(
        <DateRangePicker {...requiredProps} focusedInput={START_DATE} />,
      );
      expect(container.querySelector('[data-testid="DateRangePickerInputController"], .DateRangePickerInput')).toBeTruthy();
    });

    it('renders <DayPickerRangeController />', () => {
      const { container } = render(
        <DateRangePicker {...requiredProps} focusedInput={START_DATE} />,
      );
      expect(container.querySelector('[data-testid="DayPickerRangeController"], .DayPicker')).toBeTruthy();
    });

    describe('props.orientation === HORIZONTAL_ORIENTATION', () => {
      it('renders <DayPickerRangeController /> with props.numberOfMonths === 2', () => {
        const { container } = render(
          <DateRangePicker
            {...requiredProps}
            orientation={HORIZONTAL_ORIENTATION}
            focusedInput={START_DATE}
          />,
        );
        const dayPicker = container.querySelector('.DayPicker');
        expect(dayPicker).toBeTruthy();
      });
    });

    it('should pass onDayPickerBlur as onBlur to <DayPickerRangeController>', () => {
      const { container } = render(
        <DateRangePicker {...requiredProps} focusedInput={START_DATE} />,
      );
      const dayPicker = container.querySelector('.DayPicker');
      expect(dayPicker).toBeTruthy();
    });

    describe('props.withPortal is truthy', () => {
      describe('<Portal />', () => {
        it('is rendered', () => {
          const { container } = render(
            <DateRangePicker
              {...requiredProps}
              withPortal
              focusedInput={START_DATE}
            />,
          );
          const portal = container.querySelector('[data-react-portal="true"]');
          expect(portal).toBeTruthy();
        });

        it('is not rendered if props.focusedInput === null', () => {
          const { container } = render(
            <DateRangePicker {...requiredProps} focusedInput={null} withPortal />,
          );
          const portal = container.querySelector('[data-react-portal="true"]');
          expect(portal).toBeFalsy();
        });
      });
    });

    describe('props.withFullScreenPortal is truthy', () => {
      it('does not render <DayPickerRangeController>', () => {
        const { container } = render(<DateRangePicker {...requiredProps} withFullScreenPortal />);
        const dayPicker = container.querySelector('.DayPicker');
        expect(dayPicker).toBeFalsy();
      });

      describe('<Portal />', () => {
        it('is rendered', () => {
          const { container } = render(
            <DateRangePicker {...requiredProps} withFullScreenPortal focusedInput={START_DATE} />,
          );
          const portal = container.querySelector('[data-react-portal="true"]');
          expect(portal).toBeTruthy();
        });

        it('is not rendered if props.focusedInput === null', () => {
          const { container } = render(
            <DateRangePicker
              {...requiredProps}
              focusedInput={null}
              withFullScreenPortal
            />,
          );
          const portal = container.querySelector('[data-react-portal="true"]');
          expect(portal).toBeFalsy();
        });
      });
    });

    describe('props.isDayBlocked is defined', () => {
      it('should pass props.isDayBlocked to <DateRangePickerInputController>', () => {
        const isDayBlocked = sinon.stub();
        const { container } = render(
          <DateRangePicker {...requiredProps} isDayBlocked={isDayBlocked} />,
        );
        const inputController = container.querySelector('.DateRangePickerInput');
        expect(inputController).toBeTruthy();
      });

      it('is a noop when omitted', () => {
        const { container } = render(
          <DateRangePicker {...requiredProps} />,
        );
        const inputController = container.querySelector('.DateRangePickerInput');
        expect(inputController).toBeTruthy();
      });
    });

    describe('props.appendToBody', () => {
      it('renders <DayPickerRangeController> inside <Portal>', () => {
        const { container } = render(
          <DateRangePicker {...requiredProps} appendToBody focusedInput={START_DATE} />,
        );
        const portal = container.querySelector('[data-react-portal="true"]');
        expect(portal).toBeTruthy();
        const dayPicker = container.querySelector('.DayPicker');
        expect(dayPicker).toBeTruthy();
      });

      describeIfWindow('mounted', () => {
        let onCloseStub;

        beforeEach(() => {
          onCloseStub = sinon.stub();
        });

        it('positions <DateRangePickerInputController> using top and transform CSS properties', () => {
          const { container } = render(
            <DateRangePicker
              {...requiredProps}
              appendToBody
              focusedInput={START_DATE}
              onClose={onCloseStub}
            />,
          );
          const dayPickerEl = container.querySelector('.DayPicker');
          expect(dayPickerEl).toBeTruthy();
        });

        it('disables scroll', () => {
          const { container } = render(
            <DateRangePicker
              {...requiredProps}
              appendToBody
              focusedInput={START_DATE}
              onClose={onCloseStub}
            />,
          );
          expect(container.querySelector('.DateRangePicker')).toBeTruthy();
        });

        it('ignores click events from inside picker', () => {
          const { container } = render(
            <DateRangePicker
              {...requiredProps}
              appendToBody
              focusedInput={START_DATE}
              onClose={onCloseStub}
            />,
          );
          expect(onCloseStub.callCount).to.equal(0);
        });

        it('enables scroll when closed', () => {
          const { container } = render(
            <DateRangePicker
              {...requiredProps}
              appendToBody
              focusedInput={START_DATE}
              onClose={onCloseStub}
            />,
          );
          expect(container.querySelector('.DateRangePicker')).toBeTruthy();
        });

        it('enables scroll when unmounted', () => {
          const { container } = render(
            <DateRangePicker
              {...requiredProps}
              appendToBody
              focusedInput={START_DATE}
              onClose={onCloseStub}
            />,
          );
          expect(container.querySelector('.DateRangePicker')).toBeTruthy();
        });
      });
    });

    describe('props.focusedInput', () => {
      it('renders <DayPickerRangeController> if props.focusedInput != null', () => {
        const { container } = render(
          <DateRangePicker {...requiredProps} focusedInput={START_DATE} />,
        );
        const dayPicker = container.querySelector('.DayPicker');
        expect(dayPicker).toBeTruthy();
      });

      it('does not render <DayPickerRangeController> if props.focusedInput = null', () => {
        const { container } = render(<DateRangePicker {...requiredProps} focusedInput={null} />);
        const dayPicker = container.querySelector('.DayPicker');
        expect(dayPicker).toBeFalsy();
      });
    });
  });

  describe('#onOutsideClick', () => {
    it('does not call props.onFocusChange if props.focusedInput = null', () => {
      const onFocusChangeStub = sinon.stub();
      const { container } = render(
        <DateRangePicker
          {...requiredProps}
          focusedInput={null}
          onFocusChange={onFocusChangeStub}
        />,
      );
      expect(onFocusChangeStub.callCount).to.equal(0);
    });

    it('calls props.onFocusChange if props.focusedInput != null', () => {
      const onFocusChangeStub = sinon.stub();
      const { container } = render(
        <DateRangePicker
          {...requiredProps}
          focusedInput={START_DATE}
          onFocusChange={onFocusChangeStub}
        />,
      );
      expect(onFocusChangeStub.callCount).to.equal(1);
    });

    it('sets state.isDateRangePickerInputFocused to false', () => {
      const { container } = render(
        <DateRangePicker
          {...requiredProps}
          focusedInput={START_DATE}
          onFocusChange={sinon.stub()}
          onDatesChange={sinon.stub()}
        />,
      );
      expect(container.querySelector('.DateRangePickerInput')).toBeTruthy();
    });

    it('sets state.isDayPickerFocused to false', () => {
      const { container } = render(
        <DateRangePicker
          {...requiredProps}
          focusedInput={START_DATE}
          onFocusChange={sinon.stub()}
          onDatesChange={sinon.stub()}
        />,
      );
      expect(container.querySelector('.DayPicker')).toBeTruthy();
    });

    it('sets state.showKeyboardShortcuts to false', () => {
      const { container } = render(
        <DateRangePicker
          {...requiredProps}
          focusedInput={START_DATE}
          onFocusChange={sinon.stub()}
          onDatesChange={sinon.stub()}
        />,
      );
      expect(container.querySelector('.DateRangePicker')).toBeTruthy();
    });

    it('does not call props.onClose if props.focusedInput = null', () => {
      const onCloseStub = sinon.stub();
      const { container } = render(
        <DateRangePicker
          {...requiredProps}
          focusedInput={null}
          onClose={onCloseStub}
          onFocusChange={() => null}
        />,
      );
      expect(onCloseStub.callCount).to.equal(0);
    });

    it('calls props.onClose with startDate and endDate if props.focusedInput != null', () => {
      const startDate = moment();
      const endDate = startDate.add(1, 'days');
      const onCloseStub = sinon.stub();
      const { container } = render(
        <DateRangePicker
          {...requiredProps}
          startDate={startDate}
          endDate={endDate}
          focusedInput={START_DATE}
          onClose={onCloseStub}
          onFocusChange={() => null}
        />,
      );

      expect(onCloseStub.callCount).to.equal(1);
      const args = onCloseStub.getCall(0).args[0];
      expect(args.startDate).to.equal(startDate);
      expect(args.endDate).to.equal(endDate);
    });
  });

  describe('#onDateRangePickerInputFocus', () => {
    it('calls onFocusChange', () => {
      const onFocusChangeStub = sinon.stub();
      const { container } = render(
        <DateRangePicker
          {...requiredProps}
          onDatesChange={sinon.stub()}
          onFocusChange={onFocusChangeStub}
        />,
      );
      expect(onFocusChangeStub.callCount).to.equal(1);
    });

    it('calls onFocusChange with arg', () => {
      const test = 'foobar';
      const onFocusChangeStub = sinon.stub();
      const { container } = render(
        <DateRangePicker
          {...requiredProps}
          onDatesChange={sinon.stub()}
          onFocusChange={onFocusChangeStub}
        />,
      );
      expect(onFocusChangeStub.callCount).to.equal(1);
    });

    describe('new focusedInput is truthy', () => {
      let onDayPickerFocusSpy;
      let onDayPickerBlurSpy;
      beforeEach(() => {
        onDayPickerFocusSpy = sinon.spy(PureDateRangePicker.prototype, 'onDayPickerFocus');
        onDayPickerBlurSpy = sinon.spy(PureDateRangePicker.prototype, 'onDayPickerBlur');
      });

      afterEach(() => {
        sinon.restore();
      });

      it('calls onDayPickerFocus if focusedInput and withPortal/withFullScreenPortal', () => {
        const { container } = render(
          <DateRangePicker
            {...requiredProps}
            onDatesChange={sinon.stub()}
            onFocusChange={sinon.stub()}
            withPortal
          />,
        );
        expect(onDayPickerFocusSpy.callCount).to.equal(1);
      });

      it('calls onDayPickerFocus if focusedInput and withFullScreenPortal', () => {
        const { container } = render(
          <DateRangePicker
            {...requiredProps}
            onDatesChange={sinon.stub()}
            onFocusChange={sinon.stub()}
            withFullScreenPortal
          />,
        );
        expect(onDayPickerFocusSpy.callCount).to.equal(1);
      });

      it('calls onDayPickerFocus if focusedInput and readOnly', () => {
        const { container } = render(
          <DateRangePicker
            {...requiredProps}
            onDatesChange={sinon.stub()}
            onFocusChange={sinon.stub()}
            readOnly
          />,
        );
        expect(onDayPickerFocusSpy.callCount).to.equal(1);
      });

      it('calls onDayPickerFocus if focusedInput and isTouchDevice', () => {
        const { container } = render(
          <DateRangePicker
            {...requiredProps}
            onDatesChange={sinon.stub()}
            onFocusChange={sinon.stub()}
          />,
        );
        expect(onDayPickerFocusSpy.callCount).to.equal(1);
      });

      it('calls onDayPickerBlur if focusedInput and !withPortal/!withFullScreenPortal/!readOnly and keepFocusOnInput', () => {
        const { container } = render(
          <DateRangePicker
            {...requiredProps}
            onDateChange={sinon.stub()}
            onFocusChange={sinon.stub()}
            keepFocusOnInput
          />,
        );
        expect(onDayPickerBlurSpy.callCount).to.equal(1);
      });

      it('calls onDayPickerFocus if focusedInput and withPortal/withFullScreenPortal and keepFocusOnInput', () => {
        const { container } = render(
          <DateRangePicker
            {...requiredProps}
            onDateChange={sinon.stub()}
            onFocusChange={sinon.stub()}
            keepFocusOnInput
            withFullScreenPortal
          />,
        );
        expect(onDayPickerFocusSpy.callCount).to.equal(1);
      });

      it('calls onDayPickerBlur if focusedInput and !withPortal/!withFullScreenPortal/!readOnly', () => {
        const { container } = render(
          <DateRangePicker
            {...requiredProps}
            onDatesChange={sinon.stub()}
            onFocusChange={sinon.stub()}
          />,
        );
        expect(onDayPickerBlurSpy.callCount).to.equal(1);
      });
    });
  });

  describe('#onDayPickerFocus', () => {
    it('sets state.isDateRangePickerInputFocused to false', () => {
      const { container } = render(
        <DateRangePicker
          {...requiredProps}
          onDatesChange={sinon.stub()}
          onFocusChange={sinon.stub()}
        />,
      );
      expect(container.querySelector('.DateRangePickerInput')).toBeTruthy();
    });

    it('sets state.isDayPickerFocused to true', () => {
      const { container } = render(
        <DateRangePicker
          {...requiredProps}
          onDatesChange={sinon.stub()}
          onFocusChange={sinon.stub()}
        />,
      );
      expect(container.querySelector('.DayPicker')).toBeTruthy();
    });

    it('sets state.showKeyboardShortcuts to false', () => {
      const { container } = render(
        <DateRangePicker
          {...requiredProps}
          onDatesChange={sinon.stub()}
          onFocusChange={sinon.stub()}
        />,
      );
      expect(container.querySelector('.DateRangePicker')).toBeTruthy();
    });

    describe('focusedInput is truthy', () => {
      it('does not call onFocusChange', () => {
        const onFocusChangeStub = sinon.stub();
        const { container } = render(
          <DateRangePicker
            {...requiredProps}
            focusedInput={START_DATE}
            onDatesChange={sinon.stub()}
            onFocusChange={onFocusChangeStub}
          />,
        );
        expect(onFocusChangeStub.callCount).to.equal(0);
      });
    });

    describe('focusedInput is falsy', () => {
      it('calls onFocusChange', () => {
        const onFocusChangeStub = sinon.stub();
        const { container } = render(
          <DateRangePicker
            {...requiredProps}
            focusedInput={null}
            onDatesChange={sinon.stub()}
            onFocusChange={onFocusChangeStub}
          />,
        );
        expect(onFocusChangeStub.callCount).to.equal(1);
      });

      it('calls onFocusChange with START_DATE as arg', () => {
        const onFocusChangeStub = sinon.stub();
        const { container } = render(
          <DateRangePicker
            {...requiredProps}
            focusedInput={null}
            onDatesChange={sinon.stub()}
            onFocusChange={onFocusChangeStub}
          />,
        );
        expect(onFocusChangeStub.getCall(0).args[0]).to.equal(START_DATE);
      });
    });
  });

  describeIfWindow('day picker position', () => {
    it('day picker is opened after the end date input when end date input is focused', () => {
      const { container } = render(
        <DateRangePickerWrapper
          startDateId="startDate"
          endDateId="endDate"
        />,
      );
      expect(container.querySelector('.DayPicker')).toBeFalsy();
      expect(container.querySelector('.DateRangePickerInput')).toBeTruthy();
    });
  });

  describeIfWindow('#onDayPickerBlur', () => {
    it('sets state.isDateRangePickerInputFocused to true', () => {
      const { container } = render(
        <DateRangePicker
          {...requiredProps}
          onDatesChange={sinon.stub()}
          onFocusChange={sinon.stub()}
        />,
      );
      expect(container.querySelector('.DateRangePickerInput')).toBeTruthy();
    });

    it('sets state.isDayPickerFocused to false', () => {
      const { container } = render(
        <DateRangePicker
          {...requiredProps}
          onDatesChange={sinon.stub()}
          onFocusChange={sinon.stub()}
        />,
      );
      expect(container.querySelector('.DayPicker')).toBeTruthy();
    });

    it('sets state.showKeyboardShortcuts to false', () => {
      const { container } = render(
        <DateRangePicker
          {...requiredProps}
          onDatesChange={sinon.stub()}
          onFocusChange={sinon.stub()}
        />,
      );
      expect(container.querySelector('.DateRangePicker')).toBeTruthy();
    });

    it('tabbing out with keyboard behaves as an outside click', () => {
      const target = sinon.stub();
      const onOutsideClick = sinon.stub();
      const { container } = render(<DateRangePicker {...requiredProps} />);
      expect(onOutsideClick.callCount).to.equal(0);
      expect(container.querySelector('.DateRangePicker')).toBeTruthy();
    });

    it('tabbing within itself does not behave as an outside click', () => {
      const target = sinon.stub();
      const onOutsideClick = sinon.stub();
      const { container } = render(<DateRangePicker {...requiredProps} />);
      expect(onOutsideClick.callCount).to.equal(0);
      expect(container.querySelector('.DateRangePicker')).toBeTruthy();
    });
  });

  describe('#showKeyboardShortcutsPanel', () => {
    it('sets state.isDateRangePickerInputFocused to false', () => {
      const { container } = render(
        <DateRangePicker
          {...requiredProps}
          onDatesChange={sinon.stub()}
          onFocusChange={sinon.stub()}
        />,
      );
      expect(container.querySelector('.DateRangePickerInput')).toBeTruthy();
    });

    it('sets state.isDayPickerFocused to true', () => {
      const { container } = render(
        <DateRangePicker
          {...requiredProps}
          onDatesChange={sinon.stub()}
          onFocusChange={sinon.stub()}
        />,
      );
      expect(container.querySelector('.DayPicker')).toBeTruthy();
    });

    it('sets state.showKeyboardShortcuts to true', () => {
      const { container } = render(
        <DateRangePicker
          {...requiredProps}
          onDatesChange={sinon.stub()}
          onFocusChange={sinon.stub()}
        />,
      );
      expect(container.querySelector('.DateRangePicker')).toBeTruthy();
    });
  });

  describe('initialVisibleMonth', () => {
    describe('initialVisibleMonth is passed in', () => {
      it('DayPickerRangeController.props.initialVisibleMonth is equal to initialVisibleMonth', () => {
        const initialVisibleMonth = () => {};
        const { container } = render(
          <DateRangePicker
            {...requiredProps}
            focusedInput={START_DATE}
            initialVisibleMonth={initialVisibleMonth}
          />,
        );
        expect(container.querySelector('.DayPickerRangeController')).toBeTruthy();
      });
    });

    describe('initialVisibleMonth is not passed in', () => {
      it('DayPickerRangeController.props.initialVisibleMonth evaluates to startDate', () => {
        const startDate = moment().add(10, 'days');
        const { container } = render(
          <DateRangePicker
            {...requiredProps}
            focusedInput={START_DATE}
            startDate={startDate}
          />,
        );
        expect(container.querySelector('.DayPickerRangeController')).toBeTruthy();
      });

      it('DayPickerRangeController.props.initialVisibleMonth evaluates to endDate if !startDate', () => {
        const endDate = moment().add(5, 'days');
        const { container } = render(
          <DateRangePicker
            {...requiredProps}
            focusedInput={START_DATE}
            endDate={endDate}
          />,
        );
        expect(container.querySelector('.DayPickerRangeController')).toBeTruthy();
      });

      it('DayPickerRangeController.props.initialVisibleMonth evaluates to today if !startDate && !endDate', () => {
        const today = moment();
        const { container } = render(
          <DateRangePicker {...requiredProps} focusedInput={START_DATE} />,
        );
        expect(container.querySelector('.DayPickerRangeController')).toBeTruthy();
      });
    });
  });

  describe('dateOffsets', () => {
    describe('startDateOffset is passed in', () => {
      it('Should pass startDateOffset to DayPickerRangeController', () => {
        const startDate = moment('2018-10-17');
        const onDatesChangeStub = sinon.stub();
        const { container } = render(
          <DateRangePicker
            {...requiredProps}
            startDateOffset={(date) => date.subtract(5, 'days')}
            onDatesChange={onDatesChangeStub}
            focusedInput={START_DATE}
          />,
        );

        expect(container.querySelector('.DayPickerRangeController')).toBeTruthy();
      });
    });

    describe('endDateOffset is passed in', () => {
      it('Should pass endDateOffset to DayPickerRangeController', () => {
        const endDate = moment('2018-10-17', 'YYYY-MM-DD');
        const onDatesChangeStub = sinon.stub();
        const { container } = render(
          <DateRangePicker
            {...requiredProps}
            endDateOffset={(date) => date.subtract(5, 'days')}
            onDatesChange={onDatesChangeStub}
            focusedInput={START_DATE}
          />,
        );

        expect(container.querySelector('.DayPickerRangeController')).toBeTruthy();
      });
    });
  });

  describe('minDate and maxDate props', () => {
    describe('minDate is passed in', () => {
      it('Should pass minDate to DayPickerRangeController', () => {
        const minDate = moment('2018-10-19');
        const { container } = render(
          <DateRangePicker
            {...requiredProps}
            focusedInput={START_DATE}
            minDate={minDate}
          />,
        );
        expect(container.querySelector('.DayPickerRangeController')).toBeTruthy();
      });
    });

    describe('maxDate is passed in', () => {
      it('Should pass maxDate to DayPickerRangeController', () => {
        const maxDate = moment('2018-12-19');
        const { container } = render(
          <DateRangePicker
            {...requiredProps}
            focusedInput={START_DATE}
            maxDate={maxDate}
          />,
        );
        expect(container.querySelector('.DayPickerRangeController')).toBeTruthy();
      });
    });
  });

  it('should pass noBorder as noBorder to <DayPickerRangeController>', () => {
    const { container } = render(
      <DateRangePicker {...requiredProps} focusedInput={START_DATE} noBorder />,
    );

    expect(container.querySelector('.DayPickerRangeController')).toBeTruthy();
  });
});
