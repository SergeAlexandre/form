In this front project, add default primereact css on app.css and index.css

Create a PgadminForm component as a Card hosting a form based on the types/pgadmin.ts type

type PgadminForm haas been modified. Adjust the form

Remove the placeholder

remove the placeholders for all fields

Create a component FormTextField which will mutualize label and InputText. And use it in our card

Create a component FormSwitchField which will mutualize label and InputSwitch. And use it in our card

Reformat code to have all fields on a single line

Don't touch result layout. Format the CODE to have all <FormXxxField> on a single line

Create a component FormPasswordField which will mutualize label and InputSwitch. And use it in our card

Set label on the left for FormSwitchField, like other field

Could you make the overall aspect prettiest

Right align labels vertically

Reduce height of the input fields

Do not override the theming of primereact

Reduce vertical spacing between rows

Center the Card content

And reduce the card width

Instead of one useInput per row, setup a single useSate hosting an object of type PgadminForm (in pgadmin.ts)

The required flag is not properly set on InputText

The toggle icon on the password field is not vertically centered

NB: At this point, unable to center this icon => Delete app.css and index.css. Icon is now OK. Then:

Could you make the overall aspect prettiest

Reduce height of the input fields

Create a component FormTextAreaField which will mutualize label and InputTextArea. And use it in our card for usage field

For each FormXxxxxField, add a with property allowing field width configuration. Use current value as default

whre w-full com from ?

Use inline style for width

Remove width configuration for boolean field, as it does not work and is meaningless.

yes use size also for Password and textarea

Set 20 as default value for all sizes

Adjust buttons to have the same width

Don't change button type and onClick. Reduce button width

Align the Cancel button on the left of the card and Apply and OK on the right

Setup each card in a dialog and update main page with two button to open them.

Replace Other card by redis one

Card inside Dialog is duplicated. Fix it

For pgadmin remove the Card component by replacing it directly by the Dialog component.

For redisStack remove the Card component by replacing it directly by the Dialog component.

Arrange for the Cancel button of each form close its container Dialog

Rename handleChange to handleTextChange

Modify formFields/FormTextField and associated handleTextChange in both PgAdminForm and RedisForm to be able to set inner field like 'commander.host" or "commander.server.host"

Yes, do it for all other field type in formField folder

seems handleBooleanChange has not being adjusted

remove   <FormTextField id="commander.host" .... from pgAdminForm

setNestedValue function is duplicated

On the model of formTextField, create a component FormNumberField which will mutualize label and InputNumber. Expose the maxFractionDigits property with a default of 0

On each formField, add an optional tooltip on the label 

Tooltip does not appears. Did label support it ?

Use map to hold state in place of typed object for both PgadminForm and RedisForm. 
For dot notation field (i.e "commander.host"), use map inside map.
Preserve all other properties, such as tooltips.

On OK button, display data as json in an alert box

For dot notation field (i.e "commander.host"), use map inside map. This is still not the case

I see two issue in your work:
- You have redefined handelXxxxChange in each form, instead of using the one from misc.ts
- The initialMap does not use map in map.


use Object instead of map to handle state in PgadminForm and RedisForm

Code has been modified. Please update your cache

In FormText field, arrange the message '<div><small>{getFieldError(field ?? id)}</small></div>' to display as an error with a small popup. 
Note tooltip is already used to provide some user info.

Change linter configuration to allow 'any' 

write a function setNestedValueInPlace(...) same as setNetedValue() but updating the object in place instead of copying it.
Just add the new function, without modify anything else (Don't touch setNestedValue())



----------

This project was build using primeract.
Due to licensing issue, I would like to replace primeract by ant-design (https://ant.design/)
Could you achieve this while preserving project architecture. 
In particular, the ability to design form from yaml description.

