import React from 'react';

class NumberRow extends Component {


    render() {
        const num = this.props;
        return (<tr>
            <td>{num}</td>
            <td>
                <button className="btn btn-info" onClick={this.props.OnSelectClick}>Select</button>
            </td>
        </tr>)
    }
}
export default NumberRow;