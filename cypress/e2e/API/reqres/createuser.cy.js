describe('JSONPLACEHOLDER FULL 20 API TEST', () => {

  const baseUrl = 'https://jsonplaceholder.typicode.com'

  // ======================
  // GET POSTS
  // ======================

  it('TC01 - GET all posts', () => {
    cy.request(`${baseUrl}/posts`)
      .its('status')
      .should('eq', 200)
  })

  it('TC02 - GET single post', () => {
    cy.request(`${baseUrl}/posts/1`)
      .its('status')
      .should('eq', 200)
  })

  it('TC03 - GET post not found', () => {
    cy.request({
      url: `${baseUrl}/posts/9999`,
      failOnStatusCode: false
    }).its('status').should('eq', 404)
  })

  it('TC04 - GET posts by userId', () => {
    cy.request(`${baseUrl}/posts?userId=1`)
      .its('status')
      .should('eq', 200)
  })

  it('TC05 - GET comments of post', () => {
    cy.request(`${baseUrl}/posts/1/comments`)
      .its('status')
      .should('eq', 200)
  })

  // ======================
  // GET USERS
  // ======================

  it('TC06 - GET all users', () => {
    cy.request(`${baseUrl}/users`)
      .its('status')
      .should('eq', 200)
  })

  it('TC07 - GET single user', () => {
    cy.request(`${baseUrl}/users/1`)
      .its('status')
      .should('eq', 200)
  })

  it('TC08 - GET user not found', () => {
    cy.request({
      url: `${baseUrl}/users/999`,
      failOnStatusCode: false
    }).its('status').should('eq', 404)
  })

  // ======================
  // GET COMMENTS
  // ======================

  it('TC09 - GET all comments', () => {
    cy.request(`${baseUrl}/comments`)
      .its('status')
      .should('eq', 200)
  })

  it('TC10 - GET single comment', () => {
    cy.request(`${baseUrl}/comments/1`)
      .its('status')
      .should('eq', 200)
  })

  // ======================
  // POST
  // ======================

  it('TC11 - POST create post', () => {
    cy.request('POST', `${baseUrl}/posts`, {
      title: 'QA Testing',
      body: 'Automation Cypress',
      userId: 1
    }).its('status').should('eq', 201)
  })

  it('TC12 - POST empty body', () => {
    cy.request({
      method: 'POST',
      url: `${baseUrl}/posts`,
      body: {},
      failOnStatusCode: false
    }).its('status').should('eq', 201)
  })

  // ======================
  // PUT
  // ======================

  it('TC13 - PUT update post', () => {
    cy.request('PUT', `${baseUrl}/posts/1`, {
      id: 1,
      title: 'Updated',
      body: 'Updated body',
      userId: 1
    }).its('status').should('eq', 200)
  })

  it('TC14 - PUT without body', () => {
  cy.request({
    method: 'PUT',
    url: `${baseUrl}/posts/1`,
    body: {},
    failOnStatusCode: false
  }).then((res) => {
    expect(res.status).to.eq(200)
  })
})

  // ======================
  // PATCH
  // ======================

  it('TC15 - PATCH update title only', () => {
    cy.request('PATCH', `${baseUrl}/posts/1`, {
      title: 'Patched Title'
    }).its('status').should('eq', 200)
  })

  // ======================
  // DELETE
  // ======================

  it('TC16 - DELETE post', () => {
    cy.request('DELETE', `${baseUrl}/posts/1`)
      .its('status')
      .should('eq', 200)
  })

  it('TC17 - DELETE invalid id', () => {
    cy.request({
      method: 'DELETE',
      url: `${baseUrl}/posts/9999`,
      failOnStatusCode: false
    }).its('status').should('eq', 200)
  })

  // ======================
  // ALBUMS
  // ======================

  it('TC18 - GET all albums', () => {
    cy.request(`${baseUrl}/albums`)
      .its('status')
      .should('eq', 200)
  })

  it('TC19 - GET single album', () => {
    cy.request(`${baseUrl}/albums/1`)
      .its('status')
      .should('eq', 200)
  })

  // ======================
  // TODOS
  // ======================

  it('TC20 - GET todos', () => {
    cy.request(`${baseUrl}/todos`)
      .its('status')
      .should('eq', 200)
  })

})