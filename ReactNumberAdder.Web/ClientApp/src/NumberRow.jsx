import React, { Component } from 'react';

class NumberRow extends Component {

    render() {
        const { num, onSelectClick, isSelected, lockedNumbers} = this.props;
        return (
            <tr>
                <td>{num}</td>
                <td>
                    <button className={isSelected ? "btn btn-outline-danger" : "btn btn-outline-info"}
                        id={num}
                        onClick={onSelectClick}
                        disabled={lockedNumbers.includes(num)}                    >
                        {isSelected ? 'Remove' : 'Select'}
                    </button>
                </td>
            </tr>
        );
    }
}
export default NumberRow;