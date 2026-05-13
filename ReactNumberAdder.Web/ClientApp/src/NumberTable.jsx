import React, { Component } from 'react';
import NumberRow from "./NumberRow";


class NumberTable extends Component {

    state = {
        numberList: [],
        selectedNumbers: [],
        lockedNumbers: []
    }

    OnAddClick = () => {
        const newNum = Math.floor(Math.random() * 100) + 1;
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

    onLockClick = (num) => {
        this.setState(prev => {
            if (prev.lockedNumbers.includes(num)) {
                return { lockedNumbers: prev.lockedNumbers.filter(n => n !== num) };
            }
            return { lockedNumbers: [...prev.lockedNumbers, num] };
        });
    }

    render() {
        return (<div className="container mt-5">
            <div className=" selectedNums card">
                <ul className="list-group list-group-flush">

                    {!this.state.selectedNumbers.length && <h1></h1>}
                    {Boolean(this.state.selectedNumbers.length) &&
                        <table>
                            <thead>
                                <tr>
                                    <th>Selected Numbers:</th>
                                    <th>Lock/Unlock</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    this.state.selectedNumbers.map((num, idx) => (
                                    <tr key={`${num}-${idx}`}>
                                        <td>{num}</td>
                                        <td>
                                            <button
                                                id={`lock-${num}`} 
                                                className={this.state.lockedNumbers.includes(num) ? "unlock btn btn-dark" : "btn btn-outline-dark"}
                                                onClick={() => this.onLockClick(num)}>
                                                {this.state.lockedNumbers.includes(num) ? 'Unlock' : 'Lock'}
                                            </button>
                                        </td>
                                    </tr>
                                ))} 
                            </tbody>
                        </table>

                    }
                </ul>
            </div>
            <div className="numberTable">
                {/*<h1>Hello React!!</h1>*/}
                <button className="btn btn-outline-info w-100 mt-2" onClick={this.OnAddClick}>Add Number</button>
                <table className="table table-striped table-hover table-bordered mt-2">
                    <thead>
                        <tr>
                            <th>Number</th>
                            <th>Select/Remove</th>
                        </tr>
                    </thead>
                    <tbody>
                        {this.state.numberList.map((num, idx) =>
                            <NumberRow
                                key={`${num}-${idx}`}
                                onSelectClick={() => this.onSelectClick(num)}
                                isSelected={this.state.selectedNumbers.includes(num)}
                                num={num}
                                lockedNumbers={this.state.lockedNumbers }
                            />
                        )}
                    </tbody>
                </table>
            </div>
        </div>)
    }
}
export default NumberTable;