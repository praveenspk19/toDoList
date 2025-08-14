//props -
import PropTypes from 'prop-types' 
function Student({name="new",RollNo='0', Dept="Null", Section="Null"}){
    return (
        <div className="Student">
            <p className="name">Name:{Name}</p>
            <p className="rno">RollNo:{RollNo}</p>
            <p className="dept">Department:{Dept}</p>
            <p className="sec">Section:{Section}</p>
        </div>
    );
}
Student.propTypes={
    Name: PropTypes.string,
    RollNo: PropTypes.number,
    Dept:PropTypes.string,
    Section:PropTypes.string,
}
Student.defaultProps={
    Name:'New',
    RollNo: -1,
}
export default Student