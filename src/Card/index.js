import './index.css'
import {Component} from 'react'

class Card extends Component {
  render() {
    const {states, onDelete, isChecked} = this.props

    const {id, username, site, password} = states

    const deleted = () => {
      onDelete(id)
    }
    return (
      <li className="item-box">
        <div className="font-logo">
          <p>{username[0]}</p>
        </div>
        <div>
          <p className="username">{site}</p>
          <p className="username">{username}</p>
          {isChecked ? (
            <p className="password">{password}</p>
          ) : (
            <img
              className="pass"
              src="https://assets.ccbp.in/frontend/react-js/password-manager-stars-img.png"
              alt="stars"
            />
          )}
        </div>
        <button className="button" type="button" data-testid="delete">
          <img
            className="delete-icon"
            src="https://assets.ccbp.in/frontend/react-js/password-manager-delete-img.png"
            alt="delete"
            onClick={deleted}
          />
        </button>
      </li>
    )
  }
}

export default Card
