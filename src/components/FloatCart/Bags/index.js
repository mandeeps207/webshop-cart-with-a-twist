import React, { Component } from 'react';
import CartProduct from '../CartProduct';
import { Card, OverlayTrigger, Tooltip } from 'react-bootstrap';
import { HiPencil, HiTrash } from "react-icons/hi";
import { BsToggleOn, BsToggleOff } from 'react-icons/bs';
import { FaRegCopy } from "react-icons/fa";
import { formatPrice } from '../../../services/util';

class Bag extends Component {
    constructor(props) {
        super(props);
        this.state = {
            errorMessage: null,
            isMouseOver: false,
            changeName: false,
        };
        this.timer = null;
        this.textInput = React.createRef();
    }

    handleMouseOver = () => {
      this.setState({ isMouseOver: true });
    };

    handleMouseOut = () => {
      this.setState({ isMouseOver: false });
    };

    editBag = () => {
        if( this.props.bag.id === this.props.activeBag && this.state.changeName !== true ){
            this.setState({changeName: !this.state.changeName});
        }
    }

    changeName = event => {
        let name = event.target.value;
        if( name.length === 0 ){
            event.target.focus();
        }
        else{
            this.setState({changeName: false});
            this.props.updateCartName(name, this.props.bag.id);
        }
    }

    customToggle = (e, fromClick = false) => {
        const action = () => {
            let target = e.target, button;
            if( target.tagName.toLowerCase() === "button" ){
                button = target;
            }
            else{
                button = target.closest("button");
            }
    
            if( this.props.activeBag !== this.props.bag.id ){
                this.props.selectCart(this.props.bag.id);
            }
        }

        if( fromClick === true && !this.timer ){
            this.timer = setTimeout(() => {
                action();
                clearTimeout(this.timer);
                this.timer = null;
            }, 200);
        } else {
            if( this.timer === null ){
                action();
            }
            clearTimeout(this.timer);
            this.timer = null;
        }
    };

    componentDidUpdate(prevProps,prevState){
        if( this.state.changeName !== prevState.changeName ){
            if( this.state.changeName === true ){
                document.querySelector(`[data-input='${this.props.bag.id}']`).value = this.props.bag.name;
                document.querySelector(`[data-input='${this.props.bag.id}']`).focus();
            }

        }
        if( this.props.activeBag !== prevProps.activeBag){
            this.setState({changeName: false});
        }
    }

    removeBagFromCart = () => {
        if( window.confirm("Are you sure you want to delete this bag?") === true ){
            this.props.removeCart(this.props.bag.id);
        }
    }

    render() {
      const { bag } = this.props;
      const classes = ['shelf-item', 'shelf-bag__item'];
      const trashTooltip = (props) => (
        <Tooltip id="button-tooltip" {...props}>
          Delete Bag
        </Tooltip>
      );
      const copyTooltip = (props) => (
        <Tooltip id="button-tooltip" {...props}>
            Copy Bag
        </Tooltip>
      );
      const selectBagTooltip = (props) => (
        <Tooltip id="button-tooltip" {...props}>
          Select Bag
        </Tooltip>
      );
      const editBagTooltip = (props) => (
        <Tooltip id="button-tooltip" {...props}>
          Edit Bag
        </Tooltip>
      );
      
      if (!!this.state.isMouseOver) {
        classes.push('shelf-item--mouseover');
      }

    //   let len = "";

      let bagItems = []
      if( bag.items.length > 0 ){
        let sortedBag = [...bag.items.sort()];
        sortedBag.reverse();
          bagItems = (
            sortedBag.map(product => {
                let key = this.props.bag.id+"_"+product.id;
                return (
                    <CartProduct key={key} product={product} removeItemFromCart={this.props.removeItemFromCart} updateCartItem={this.props.updateCartItem} parent={this.props.bag.id} />
                );
            })
          )
      }

        let classnames = ["w-100"];
        let itemContainer = ["accordion-collapse", "collapse"];
        if( bag.id === this.props.activeBag ){
            classnames.push("active-bag");
            itemContainer.push("show");
        }

      return (
            <Card className={classnames.join(' ')} data-bag={bag.id}>
                <Card.Header>
                    <div className='d-flex justify-content-between'>
                        <div className="shelf-bag__name ps-3" role="button" onDoubleClick={() => this.editBag()} onClick={event => this.customToggle(event, true)}>
                            <p className='title d-flex justify-content-between mb-0'>
                                {
                                    this.state.changeName ? (<input type='text' data-input={bag.id} onBlur={(e) => this.changeName(e)} />) : (<span style={{fontWeight: "600"}}>{bag.name}</span>)
                                }
                            </p>
                        </div>
                        <div className='shelf-bag__icons d-flex align-items-center'>
                            <div>
                                <OverlayTrigger
                                    key="top"
                                    placement="top"
                                    overlay={selectBagTooltip}
                                >
                                    <button type="button" className="shelf-bag__icon" onClick={(event) => this.customToggle(event)}>{ this.props.activeBag === bag.id ? <BsToggleOn style={{color: "green"}} /> : <BsToggleOff style={{color: "#cbcb24"}} />}</button>
                                </OverlayTrigger>
                            </div>
                            <div>
                                <OverlayTrigger
                                    key="top"
                                    placement="top"
                                    overlay={editBagTooltip}
                                >
                                    <button type="button" className="shelf-bag__icon" onClick={() => this.editBag()}><HiPencil /> </button>
                                </OverlayTrigger>
                            </div>
                            <div>
                                <OverlayTrigger
                                    key="top"
                                    placement="top"
                                    overlay={copyTooltip}
                                >
                                <button type='button' className="shelf-bag__icon" onClick={() => this.props.copyCart(this.props.bag.id) }><FaRegCopy /></button>
                                </OverlayTrigger>
                            </div>
                            <div>
                                <OverlayTrigger
                                    key="top"
                                    placement="top"
                                    overlay={trashTooltip}
                                >
                                <button type="button" className="shelf-bag__icon"
                                    onClick={() => this.removeBagFromCart()} ><HiTrash /></button>
                                </OverlayTrigger>
                            </div>
                        </div>
                    </div>
                </Card.Header>
                <div className={itemContainer.join(' ')}>
                    <Card.Body>
                        <div className='shelf-bag__my-items'>
                            {
                                bagItems
                            }
                        </div>
                    </Card.Body>
                </div>
                <Card.Footer>
                    <div className="d-flex justify-content-between border-top pt-2">
                        <div className="sub fw-bold text-success" style={{flex: "0 0 70%"}}>Bag Subtotal</div>
                        <div className='text-warning'>
                        {this.props.currencyFormat} { formatPrice(this.props.total, this.props.currencyFormat) }
                        </div>
                    </div>
                </Card.Footer>
            </Card>
      )
    }
}

export default Bag;