1. **Account — signup/login, guest mode, what syncs, offline use.**
To begin with the app is offline mode mainly but supports saving notes to the cloud to access from other devices (or the website which might be a good option in the future). The notes are first saved to the device where they were created on and then saved on the cloud, if the device isn't connected to wifi he can see the note saved on his computer offline but cant on other devices until he connects to wifi to sync it to cloud however if the user is on another device, it is able to download the note and to edit it then it is saved to that device. Creating an account is a must. Signup and login both supports otp and password and an email is required and verified (but for dev purposes we can bypass this until its ready for production). For guest mode the user is eligible for one note and limited AI usage and note is only saved offline.
2. **Home / startup — what the user sees when opening the app.**
First the app should open extremely fast without errors, at start up the user sees a i dont know how to say it like a window like that of adobe products with the app title (Which im thinking of naming Key Strokes) and image in the background representing the main idea of the app and some information and version of the app while the app is loading which as said before it should be really as fast as possible and then the app opens to the last note the user was typing in at the line he was editing and ready to continue to work without any new delays and the user is able to change the notebook or pad if they want. and if he is a new user, meaning there is no new notes a tutorial introducing the app and guiding them through from creating a notebook and a note and typing in it and using ai and suggestions and important interactions.
3. **Notebook — creation, naming, color, renaming, deleting, ordering.**
A notebook contains a series of pads where the user types notes on. the notebook at creation by pressing a + sign at the begining of the carousel (this part will be discussed later in the file) a popup will show at there screen with only a color circle icon and a input to enter the notebook name and an create button and an x button to cancel. Now lets go into details of each component: the color icon this is the color of the notebook, it is chosen from a set of 24 unique colors that do not overlap and chosen at random making sure that the color is not already taken by any other previous notebooks unless all colors have been used then repeat and on the same level meaning the row next to the color icon circle logo there would be the input for the notebook name that will be taking 80 % of the row excluding padding it should have a placeholder and typing priority so that the user directly creates the notebook and starts typing the name and it should be checking for injections with only letters, numbers, parenthesis, '-', '\_', and spaces only allowed. under them lay the Create button with the word create in it and the user can bypass it just by pressing enter or esc to cancel instead of clicking the X too. Now lets say the user wants to change the color the was assigned he should do so manually by clicking the color icon and the colors available should appear so he can chose. right clicking the notebook in the carousel shows the options to rename and change color and to delete and if to delete pop up dialogue to verify delete.
4. **Notebook carousel/notch — exactly how opening, scrolling, fading, selecting, and closing it works.**
The notch like that of the iPhone x not the floating one the one extending from the top. So, in the app it should be extending from the top of the screen with the open notebooks name in it and if the name doesn't fit just make it roll to right round and round and a shadow and the color of the current working notebook on the white notepad and black if the user turns on dark mode. this is a clickable notch and its shortcut is ctrl + win or equivalent on mac. when it opens it slides down revealing a rectangle centered taking 60% of the screens width with round edges with all the notepads in the opened notebook and above the notepads a small back arrow button that makes the notepads compressed as the notebooks slide down from the top compressing them. both notepads and notebooks scroll horizontally. and to select a notepad or notebook click it and the notch slides back up to original state unless the user selected a notebook then the notepads expands and pushes the notebooks back up hiding then and then selecting a notepad slides the notch to original state.
5. **Notes — creating, naming, deleting, duplicating, moving between notebooks.**
To be able to create a note the user needs to be in a notebook first then if there is not notepads and the notch is open then show no notepads and create a notepad by referencing with an arrow and saying click this to create a new notepad instantly or use the ctrl+win+n shortcut to a + button to the left side in the notch next to the notebook name and next to it a setting gear icon that opens the settings tab(to be discussed later) and they should be visible at all times in the notch whether opened or closed. if the + icon is clicked or used the shortcut a popup like that of the notebook opens exactly the same but without the color and with the input prioritized and the place holder updated to notepads and the enter and esc functionalities. and same for notebooks, right clicking the notepad shows the options to rename delete and move from notebook to another, after clicking the move option the notebooks show in the carousel then clicking one moves it to that notebook and set the current working notebook that one.
6. **Note carousel — how notes appear and how the wheel/carousel behaves.**
Notes and notebooks both with the same way a square with rounded corners next to each other in the carousel with distancing and they roll as i scroll infinitely unless its the notebooks then we start and we roll till the last notebook and we stop and we need to scroll the other way to go back. The notepads components contains the date modified and the title if there is and the some text that is in the notepad but with out expanding the size of the notepad option. if its a notebook then the component has a background color of the color assigned with 50% lightened and the name and the date modified.
7. **Sections — Alt+S, titled/untitled sections, deleting, moving, merging, default section.**
In the notepad chosen the user has already a default section that he types in, the section has a title that the user is able to set and is somehow transparent a bit so that they dont look like part of the notes if the user doenst put a title manually and skip that then the title is set to the first 5 words typed in that section. if the note is empty then make the title of the default section the priority input and enter to start typing tin the section actual notes and same if the users creates a new section with Alt+S the title is set as priority input and enter whether with title or not. the title input/shows is above the section to the left. and next to it but to the extreme right three icons the up arrow to move the section up if allowed, down arrow to move the section down and trash bin to delete. user can merge 2 sections.
8. **Normal text — typing, paragraphs, Enter behavior, indentation, lists, headings.**
typing is normal like typing in word with a font that is easy to look at and doesn't generate a headache looking at it for too long. allow word wrap without justification. enter goes to a new line in the section unless there was an automated suggestion which we will talk about later. use tab and spaces for indentation. lists we will talk about this later. and heading no need as the user can type and make the font of a text larger and bold and underlined making it a header plus section titles can be considered headers.
9. **Text selection — mouse/keyboard selection and what happens immediately after selection.**
for text selection the user first is able to jump from section to section using the arrow keys for navigation skipping over the titles. then the user can select using the general shortcuts to select line by line or word by word using the ctrl and the shift and the arrows and the cursor position or using the mouse pointer by dragging. after selection the format bar shows above the selection with tools like font size and color and bold and italic and underline and highlight and making it as minimalistic as possible.
10. **Selection formatting bar — bold, italic, underline, colors, highlights, numbered shortcuts 1–0, etc.**
so the format bar is a slim thin bar with semi circle edges that floats on the note pad with shadows. it shows above the highlighted text with the logos of the bold as **B** and italic as *I* and the font as the number and the color as the color icon circle and the highlight as a square color icon and the underline as the U underlined. the order is **B**, *I*, U, fontsize, color, highlight. For fast access using the keyboard, each option has a number that shows as a subscript to the option ie: B with 1 as subscript. the user needs to press ctrl+NUMBER to activate it. if the user wants to activate fontsize then he is able to use up and down arrows to increase and decrease then enter to save it or esc to cancel and stays in the formatting bar incase he needs to edit more. if he activates the the color same as font the user uses the up and down arrow to chose from a set of 24 colors built in and enter to save and esc to cancel and same process and functionalities for the highlighting. when he finishes editing he clicks esc and if he selects and doesn't want to edit he can still esc and nothing changes and the bar disappears and the text stays selected. while bar open and formatting show the updates in real time.
11. **Algorithmic detection — what patterns the app should recognize without AI.**
the app should everything that can be done using algorithms or built in small ai in the note app like:
* math equations (automatic detection when typing +, -, =, \*, ^ for exponent, sqrt for square root, sum for summation, prod for product, int for integral, lim for limit, d/dx for derivative, partial for partial derivative, \[\[],\[]] for matrix, vec() for vector, infinity, !=, >=, <=, == for equivalence)
* code block (automatic when typing ```)
* calculator (automatic when typing = with operands and operators)
* bullet list (automatic when typing -)
* numbered list (automatic when typing 1.)
* checklist (automatic when typing \[])
* quote (automatic when typing >)
* divider (automatic when typing ---)
* fraction (automatic when typing / between operands (part of the math equations))
* subscript (automatic when typing X\_NUMBER)
* Greek letters (automatic when typing alpha, theta, beta, ...)
* chemical formulas (automatic when typing letters and numbers like H2SO4)
* chemical reactions (automatic when typing chemical formulas and + and ->)
* scientific notation (automatic built from numbers and \*10^NUMBER)
* links (automatic when typing https://)
* flow chart (automatic when typing \[] -> \[] -> \[] ....)
* set notation (automatic when typing union, intersection, complement, belongs, is sub set of)
* logic notation (automatic when typing implies and if and only if)
* units (automatic built with letters and mathematical  and numbers and superscript)
* tables (automatic when typing table)
* graphs (automatic when typing xy graph or xyz graph)
* charts (automatic when typing \[any type of chart name])
* shapes (automatic when typing square, triangle(all the type), circle, rectangle, trapizoid, rhumbus, cloud, heart, ...)
* comparison bubbles (automatic when typing compare)
12. **AI automatic detection — what AI should notice while you type and when it should make suggestions.**
* i dont know im confused right now how to devide them and what requieres what.
12. **Suggestion bar — appearance, location, Tab acceptance, Esc rejection.**
like the format bar it should be above the like that was detected and instead of the formating options show the suggestion with tab to accept and esc to cancel.
13. **Suggestion queue — multiple suggestions, ordering, moving through them, when they're discarded.**
its like a stack last in first out and if the suggestion is not visible on the screen then when the user press tab then dont accept directly but scroll to it then ask to verify by pressing tab again. if the user exits the note or app then discard them. when the user accepts the suggestion then replace the selection that activated the automation with the suggestion without affecting other info in the same line.
14. **AI / commands — how /prompt works, when Enter submits it, and what context AI receives.**
by typing / then the prompt the ai activates and the user can reference only info in the same section only.
15. **AI + selected content — what happens when text/objects are selected before a / command.**
abort this option no need after in number 14 previously.
16. **AI preview — how generated tables/diagrams/equations/etc. appear before acceptance.**
same as the formatter bar but it maybe not be thin to fit the info whether info or diagrams. i should span from the /command and up not hiding the user area to type by the time or after the generation.
17. **Undo/redo — especially after accepting large AI transformations.**
ctrl+z and ctrl+y like usual and saves only per session so if exit app history resets.
18. **Equations — typing syntax, automatic detection, rendering, editing variables/bounds/fractions/symbols afterward.**
the equations should all automatic meaning when im typing 2 + 2 = 4 it will actually detect that an equation is being typed and because of the operands and the operators or it could be x + y = z, operands can not be only numbers and then it will wrap the equation into a equation object that is fully editable and of course this is a suggestion and it should show above the line where it was detected waiting till the user accepts by tab or cancel by esc and should show how it looks like to the user before he accepts and if accepted he has the ability to center it in the middle of the notepad and undoing it would send it back to where it was. and all is editable after wards like using the arrow keys i can run through the equation inside and out of it and i can edit the operand the operator and it should all update the rendering and use some math font that distinguishes it from the normal text. if the user accepts and then tries to backspace then transform the equation back to text.
19. **Calculator — how calculations are entered, displayed, reused and inserted into notes.**
after the equation is formed easy if there an equal sign and nothing after and is able to calculate the answer then give a suggestion to display the answer. and if there is variables and is able to solve for that variable then suggest to display the value of the variable under the equation if the equation cant be solved then do nothing.
20. **Code blocks — triple-backtick behavior, language selection/detection, editing, syntax highlighting.**
if the user types on a new line ``` or \[coding lang]``` then create a coding box where the user can type code with editor behavior line word wrap and line numbering and shortcuts and name and variable highlights and auto indentation and lang formatting. and at the end of the code box if the user types ``` on a new line in the code box then remove this line and end the code box and put the cursor on a new line after the box. if lang detection is easy then do it if not then do not display the language unless the user supplies it in \[code lang]```.
21. **Tables — creation, editing cells, adding/removing rows/columns, keyboard navigation.**
if the user types table on a new line the suggest a table with 3 cols and 2 rows by default unless the user types table R by C then create a table withe R rows and C columns. the user can use arrows to navigate between then in and out of the table. add + icon at the ends of the table to add rows and colomns and add it between the columns too.
22. **Diagrams — nodes/bubbles, arrows, labels, editing, moving nodes, keyboard interaction.**
like normal diagrams lets built them on the spot
23. **2D graphs — functions, axes, zooming, labels, multiple functions and editing.**
make it like a box or window where the user is able to see the x and y axis and a significant part of the function shown and and next to it the list of functions drawn where the user is able to reveal and hide each and zoom and pan the graph
24. **3D graphs — surfaces, XYZ axes, rotation, zooming and editing.**
same as the 2d but the user can zoom pan and rotate by holding ctrl.
25. **Geometry — circles, triangles, cubes, cones, measurements, coordinates, labels, etc.**
normal when the shape is typed suggest to draw the shape and if there is the shape and the measurements like radius they draw using these measurements not the defaults.
26. **Charts/statistics — pie charts, bar charts, histograms, box plots, scatter plots, etc.**
if the user type the cart name then suggest the chart and if he accepts then show like an spreadsheet kind of pop up to input the data or he can import the data from files. then show the chart with legend if needed and title that the user input in the popup and show a edit button incase the user want to edit the data.
27. **Definitions — how definition detection works and what the suggested definition table looks like.**
idk how we can do this in algorithm without detecting everything as definition but we will figure it out.
28. **Lists — numbered, bullets, nested lists, checklists and AI restructuring.**
if the user types 1. or A. or 1) or A) or roman numeral like I. or i. and then if the user new lines then continue with the list format until he enter again without typing anything or by clicking backspace and if he clicks TAB without anything suggested then indent and use a, b, c, ... and make sure that to follow the . or ) convention. for bullet points detect when typing - on new line. for checklist detect when typing \[].
29. **Headings/titles — heading levels and automatic detection.**
no need
30. **Other special blocks — quotes, warnings, examples, theorems, formulas, references, images, links, files, etc.**
for quotes when typing > at beginning of new line then make a box with darker bg color to store the text or >\[text] automatically detect the text and put in a quote box. images by typing image then prompt the user to input an image from files. links auto detect them and make them blue and underlined. files idk why there would be files.
31. **Object selection — what happens when you click an equation/table/diagram/graph instead of text.**
u can see the objects inside the that u can interact with and edit same if the user enters it by navigating cursor into one with the arrows.
32. **Object editing — how structured objects expose their editable fields.**
square with gray outline and empty fill.
33. **Object movement — whether blocks can be dragged/reordered or only moved with keyboard commands.**
usually no dragging only some objects are allowed to be centered but this by button click.
34. **Copy/paste — especially copying between your app, Word, websites, code editors, etc.**
copy and paste as text or as link or as table if able to detect table pasting or diagram like from word if readable this way.
35. **AI-generated explanations — for example /derive this formula, and how the generated steps appear.**
as plain text if they include list formulas and equations and tables and bullets then show them but with the app formats.
36. **AI conversation/context — whether AI remembers earlier commands within a note, section, notebook, or nowhere.**
no  the user references in case he wants.
37. **AI mistakes — correction/regeneration/editing when the AI misunderstands the notes.**
usually if the user doesn't like the answer he deletes it like selects it backspace or delete and prompt it again wit the notes.
38. **Keyboard shortcuts — the complete philosophy beyond Tab, Esc, /, and Alt+S.**
Tab to accept suggestion if there is if not the tab works normally. ESC to decline suggestion or exit or cancel. / to prompt the ai. ALT+S to create a new section.
39. **Mouse behavior — what should require/allow the mouse versus remaining keyboard-accessible.**
normal the user can use mouse if they want but we encourage keyboard to maximize speed and performance in not taking.
40. **Autosave — how quickly notes save and whether the user ever sees a Save button.**
save and upload every 10 mins or when the user clicks ctrl+s and if the user exits the app save before fully killing the process and upload too.
41. **Offline mode — what continues working without internet, particularly algorithms, calculator and AI.**
in offline mode stop upload to server and /prompt stop working only algorithms and calculator works and keep saving to computer until wifi is back then upload to server.
42. **Synchronization — what happens when the same note is edited on two devices.**
if some is editing and connected to wifi then restrict editing on the other device. if one is connected and the other not then the one connected is the one that persists the one not connected will be notified that the database has a conflict and will ask for confirmation by some method where i dont need to pay like email or WhatsApp or google auth...
43. **History/versioning — whether users can restore an older version of a note.**
only undo redo no versioning.
44. **Search — searching within a note, notebook, or all notebooks.**
the user types on a new line any where search and a search popup opens arrows to select result tab to accept and esc to close the search popup and the search key word should disappear. results can be notebooks and notepads and within the same note.
45. **Export — PDF, print, Markdown, Word, images, etc.**
only export to pdf.
46. **Import — whether existing notes/documents can be brought in.**
no imports allowed the data stored in the note app are saved in the note app app files and cant be saved else where so they cant be exported and the user cant find them easily.
47. **Themes/appearance — white-only initially, dark mode, fonts, notebook colors, spacing.**
default to white initially and later when we implement dark mode then dark gray. fonts i haven't decided color spacing to be decided.
48. **Settings — what users should actually be allowed to customize.**
when the user clicks the settings icon then a popup opens with a left side bar and setting on the right. tabs are profile: edit username, change email, resync data with server, delete account, change password. notes: change font by uploading costume fonts or choosing from what is available, font size, font default color, spacing, gb color and each for dark and light mode meaning 2 of each. Notebooks: user can see notebooks and delete then edit them and reorder them. general: open at start up, reset data, theme dark or light, fullscreen, windowed options. terms and services of use. shortcuts and allow the user to edit them and reveal conflicts. about: about the app and license and version.
49. **Notifications/status UI — syncing, offline, AI processing, errors, calculator errors, etc.**
loading icon on the line where /prompt is working, and notification popup in the bottom right of the screen like sync errors and conflict error and offline and online status.
50. **Performance expectations — what must feel instantaneous and what can reasonably take a second or two.**
the opening of the app and the loading of note books needs to be instantaneous and the algorithm needs to detect with perfect accuracy very fast too. and saving too should be fast.
51. **Privacy — what gets sent to AI, especially selected notes versus entire notes.**
referenced notes only are sent to ai in the same section.
52. **Limits — note size, number of notebooks, diagrams, AI usage, etc.**
no limits until now by make sure to make it accommodate for future possible limits and subscription plans.
53. **Home/account management — profile, logout, delete account, storage information.**
no home page directly open the last note the user worked in and if the user is new then tutorial will help create note and notebook and start. profile are in settings.
54. **Windows-specific behavior — window controls, fullscreen, startup behavior, local files, shortcuts.**
window should be fullscreen for better experience but can be windowed if the user chooses in settings.
55. **Web-specific behavior — browser shortcuts, refresh protection, installable/PWA behavior.**
also fullscreen recommended and maybe the web might be read only.
56. **The boundary of V1 — which of everything above must exist in the first usable release and which features we deliberately postpone.**

&#x20;  everything should be done only the ai prompting and web are postponed.

