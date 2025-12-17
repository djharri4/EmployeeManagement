# Debugging Employee Creation Issue

## Common Issues:

1. **User doesn't have an organization**
   - Solution: Go to Settings → Organization Setup and create an organization first

2. **Backend not receiving the request**
   - Check browser console (F12) for errors
   - Check network tab to see if request is being sent

3. **Authentication token expired**
   - Try logging out and logging back in

## To Test:

1. Open browser console (F12)
2. Try to create an employee
3. Check the Network tab for the POST request to `/api/employees`
4. Look at the response - what error message do you see?

## Quick Fix:

Make sure you've created an organization first:
1. Login
2. Go to Settings or Organization Setup
3. Create your organization
4. Then try creating an employee

