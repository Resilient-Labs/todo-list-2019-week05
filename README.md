# ✅ Week05 Bootcamp2019 Project: Todo List

### Goal: Build a Simple Todo List

### How to submit your code for review:

- Fork and clone this repo
- Create a new branch called answer
- Checkout answer branch
- Push to your fork
- Issue a pull request
- Your pull request description should contain the following:
  - (1 to 5 no 3) I completed the challenge
  - (1 to 5 no 3) I feel good about my code
  - Anything specific on which you want feedback!

Example:
```
I completed the challenge: 5
I feel good about my code: 4
I'm not sure if my constructors are setup cleanly...
```

My Awesome Project

Very simple to do list. Create list items in the input section, mark them completed. Comes with functionality to remove completed items, or remove all items.

Link to project: https://justinjoshistodolist.netlify.app/

![Screenshot](image-2.png)

How It's Made:

Tech used: HTML, CSS, JavaScript

The core engine of this app relies on the event object and event bubbling. The add button is an event listener that adds innerHTML to a paragraph element. This paragraph element is an event listener, and using event delegation passes it's event listener down to its child elements. The function given to that event listener takes in the event object and calls the originalTarget property, which grabs the element the user clicked on at the time of the click event. Then, i simply added styling to remove the element from the display.

Optimizations

I would add better styling, make it branded with my own personal brand, and remove the elements from the dom entirely if possible.

Lessons Learned:
The biggest thing i learned with this project was about event bubbling and the event object. Those two concepts made this project simple and easy. originalTarget helped me make sure the proper item was being selected to be given the strikethrough styling.