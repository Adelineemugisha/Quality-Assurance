  const uniqueEmail = `student${Date.now()}@test.com`
  const password = 'Password123'
  const username = 'Cypress Tester'
  before(() => {
    cy.clearCookies()
    cy.clearLocalStorage()
  })
  beforeEach(() => {
    cy.visit('https://automationexercise.com')
    cy.get('body').then(($body) => {
      if ($body.find('.modal-content').length > 0) {
        cy.get('.modal-content').invoke('remove')
      }
    })
  })

 
  it('Test Case 1: Verify Homepage Loads', () => {
   cy.url().should('eq', 'https://automationexercise.com/')
    cy.get('.logo img').should('be.visible')
    cy.get('.nav.navbar-nav').should('be.visible')
    cy.get('a[href="/login"]').should('be.visible')
  })


  it('Test Case 2: Register a New User', () => {
    cy.get('a[href="/login"]').click()
    cy.get('[data-qa="signup-name"]').type(username)
    cy.get('[data-qa="signup-email"]').type(uniqueEmail)
    cy.get('[data-qa="signup-button"]').click()
    cy.get('#id_gender1').click() 
    cy.get('[data-qa="password"]').type(password)
    cy.get('[data-qa="days"]').select('15')
    cy.get('[data-qa="months"]').select('January')
    cy.get('[data-qa="years"]').select('2000')
    cy.get('[data-qa="first_name"]').type('John')
    cy.get('[data-qa="last_name"]').type('Doe')
    cy.get('[data-qa="company"]').type('QA Academy')
    cy.get('[data-qa="address"]').type('123 Test Street')
    cy.get('[data-qa="country"]').select('United States')
    cy.get('[data-qa="state"]').type('New York')
    cy.get('[data-qa="city"]').type('New York City')
    cy.get('[data-qa="zipcode"]').type('10001')
    cy.get('[data-qa="mobile_number"]').type('1234567890')
    cy.get('[data-qa="create-account"]').click()
    cy.get('[data-qa="account-created"]').should('be.visible')
    cy.get('[data-qa="continue-button"]').click()
    cy.contains(`Logged in as ${username}`).should('be.visible')
    cy.get('a[href="/delete_account"]').click()
    cy.get('[data-qa="account-deleted"]').should('be.visible')
    cy.get('[data-qa="continue-button"]').click()
  })

  
  it('Test Case 3: Login With Valid Credentials', () => {
    cy.get('a[href="/login"]').click()
    cy.get('[data-qa="signup-name"]').type(username)
    cy.get('[data-qa="signup-email"]').type(uniqueEmail)
    cy.get('[data-qa="signup-button"]').click()
    cy.get('#id_gender1').click()
    cy.get('[data-qa="password"]').type(password)
    cy.get('[data-qa="first_name"]').type('John')
    cy.get('[data-qa="last_name"]').type('Doe')
    cy.get('[data-qa="address"]').type('123 Test Street')
    cy.get('[data-qa="state"]').type('New York')
    cy.get('[data-qa="city"]').type('New York City')
    cy.get('[data-qa="zipcode"]').type('10001')
    cy.get('[data-qa="mobile_number"]').type('1234567890')
    cy.get('[data-qa="create-account"]').click()
    cy.get('[data-qa="continue-button"]').click()
    cy.get('a[href="/logout"]').click()
    cy.login(uniqueEmail, password)
    cy.contains(`Logged in as ${username}`).should('be.visible')
    cy.get('a[href="/logout"]').click()
    cy.url().should('include', '/login')
  })

  it('Test Case 4: Login With Invalid Credentials', () => {
    cy.login('wrongstudent@fake.com', 'InvalidPass123')
    cy.get('form[action="/login"] p').should('contain', 'Your email or password is incorrect!')
  })


  it('Test Case 5: Search for a Product', () => {
    cy.get('a[href="/products"]').click()
    cy.url().should('include', '/products')
    cy.get('#search_product').type('dress')
    cy.get('#submit_search').click()
    cy.get('.title').should('contain', 'Searched Products')
   cy.get('.productinfo').each(($el) => {
  cy.wrap($el).find('p').invoke('text').then((text) => {
    expect(text.toLowerCase()).to.include('dress')
  })
})
  })


  it('Test Case 6: View Product Details', () => {
    cy.get('a[href="/products"]').click()
    cy.get('.choose a').first().click()
    cy.url().should('include', '/product_details')
    cy.get('.product-information h2').should('be.visible')
    cy.get('.product-information p').eq(0).should('contain', 'Category:')
    cy.get('.product-information span span').should('be.visible')
    cy.get('.product-information p').eq(1).should('contain', 'Availability:')
    cy.get('.product-information p').eq(2).should('contain', 'Condition:')
    cy.get('.product-information p').eq(3).should('contain', 'Brand:')
  })

 
  it('Test Case 7: Add Product to Cart', () => {
  
    cy.get('a[href="/products"]').click()
    cy.get('.add-to-cart').first().click()
    cy.get('.modal-body a[href="/view_cart"]').click()
    cy.url().should('include', '/view_cart')
    cy.get('#cart_info_table tbody tr').should('have.length', 1)
    cy.get('.cart_price').should('be.visible')
    cy.get('.cart_quantity').should('be.visible')
  })
  it('Test Case 8: Remove Product From Cart', () => {
    cy.get('a[href="/products"]').click()
    cy.get('.add-to-cart').first().click()
    cy.get('.modal-body a[href="/view_cart"]').click()
    cy.get('.cart_quantity_delete').click()
    cy.get('#empty_cart').should('be.visible')
  })

 
  it('Test Case 9: Submit Contact Us Form', () => {
    cy.get('a[href="/contact_us"]').click()
    cy.get('[data-qa="name"]').type('John Doe')
    cy.get('[data-qa="email"]').type('john@test.com')
    cy.get('[data-qa="subject"]').type('Support Request')
    cy.get('[data-qa="message"]').type('This is a test message for automation script validation.')
    cy.on('window:confirm', (text) => {
      expect(text).to.contains('Press OK to proceed')
      return true
    })
    
    cy.get('[data-qa="submit-button"]').click()
    cy.get('.status.alert.alert-success').should('contain', 'Success! Your details have been submitted successfully.')
  })


  
  it('Challenge 1: Add Multiple Products', () => {
    cy.get('a[href="/products"]').click()
    cy.get('.add-to-cart').eq(0).click()
    cy.get('.close-modal').click()
    cy.get('.add-to-cart').eq(2).click()
    cy.get('.modal-body a[href="/view_cart"]').click()
    cy.get('#cart_info_table tbody tr').should('have.length', 2)
  })

  it('Challenge 3: Subscribe to Newsletter', () => {
    cy.get('#footer').scrollIntoView()
    cy.get('#susbscribe_email').type('newsletter@test.com')
    cy.get('#subscribe').click()}
  )
