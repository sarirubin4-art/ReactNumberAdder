import React, { Component } from 'react';
import NumberRow from "./NumberRow";


class NumberTable extends Component {

    state = {
        numberList:[],
        selectedNumbers :[],
        lockedNumbers :[]
    }

    OnAddClick = () => {
        const newNum = math.round(math.random());
        this.setState({ numberList: [...this.state.numberList, newNum] })
    }

    onSelectClick = (number) => {
        if (this.state.selectedNumbers.includes(number)) {
            const filtered = this.state.selectedNumbers.filter(num => num !== number);
            this.setState({ selectedNumbers: filtered })
        }
        else {
            const copy = [...this.state.selectedNumbers, number];
            this.setState({ selectedNumbers: copy });
        }
    }

    render() {
        return (<div className="numberTable container mt-5">
            <h1>Hello React!!</h1>
            <button className="btn btn-outline-info">Add Number</button>
        <table className="table table-striped table-hover table-bordered">
            <thead>
                <tr>
                    <th>Number</th>
                    <th>Select/Remove</th>
                </tr>
            </thead>
                <tbody>
                    {this.state.numberList.map((num) => <NumberRow num={num} isSelected={this.state.selectedNumbers.includes(num)}></NumberRow>)}
            </tbody>
            </table>
        </div>)
    }
}
export default NumberTable;