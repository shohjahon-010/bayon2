"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { User, Package, Settings, LogOut } from "lucide-react"

// Sample user data
const USER_DATA = {
  firstName: "John",
  lastName: "Doe",
  email: "john.doe@example.com",
  phone: "+1 (555) 123-4567",
  address: "123 Main Street",
  city: "New York",
  state: "NY",
  zipCode: "10001",
}

// Sample order history
const ORDERS = [
  {
    id: "ORD-001",
    date: "2024-10-20",
    total: 45.97,
    status: "Delivered",
    items: [
      { title: "The Great Gatsby", quantity: 1, price: 12.99 },
      { title: "To Kill a Mockingbird", quantity: 1, price: 14.99 },
    ],
  },
  {
    id: "ORD-002",
    date: "2024-10-15",
    total: 16.79,
    status: "Delivered",
    items: [{ title: "1984", quantity: 1, price: 13.99 }],
  },
  {
    id: "ORD-003",
    date: "2024-10-10",
    total: 26.78,
    status: "In Transit",
    items: [
      { title: "Pride and Prejudice", quantity: 1, price: 11.99 },
      { title: "The Hobbit", quantity: 1, price: 15.99 },
    ],
  },
]

export function AccountDashboard() {
  const [isEditing, setIsEditing] = useState(false)
  const [userData, setUserData] = useState(USER_DATA)
  const [formData, setFormData] = useState(USER_DATA)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSaveProfile = () => {
    setUserData(formData)
    setIsEditing(false)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Delivered":
        return "text-green-600 bg-green-50"
      case "In Transit":
        return "text-blue-600 bg-blue-50"
      case "Processing":
        return "text-yellow-600 bg-yellow-50"
      default:
        return "text-gray-600 bg-gray-50"
    }
  }

  return (
    <section className="py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-foreground">My Account</h1>
          <Button variant="outline" className="gap-2 bg-transparent">
            <LogOut className="w-4 h-4" />
            Logout
          </Button>
        </div>

        <Tabs defaultValue="profile" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="profile" className="gap-2">
              <User className="w-4 h-4" />
              <span className="hidden sm:inline">Profile</span>
            </TabsTrigger>
            <TabsTrigger value="orders" className="gap-2">
              <Package className="w-4 h-4" />
              <span className="hidden sm:inline">Orders</span>
            </TabsTrigger>
            <TabsTrigger value="settings" className="gap-2">
              <Settings className="w-4 h-4" />
              <span className="hidden sm:inline">Settings</span>
            </TabsTrigger>
          </TabsList>

          {/* Profile Tab */}
          <TabsContent value="profile">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Profile Information</CardTitle>
                <Button
                  variant={isEditing ? "default" : "outline"}
                  onClick={() => (isEditing ? handleSaveProfile() : setIsEditing(true))}
                  className={isEditing ? "" : "bg-transparent"}
                >
                  {isEditing ? "Save Changes" : "Edit Profile"}
                </Button>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground mb-2 block">First Name</label>
                    {isEditing ? (
                      <Input
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        placeholder="First Name"
                      />
                    ) : (
                      <p className="text-foreground font-medium">{userData.firstName}</p>
                    )}
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground mb-2 block">Last Name</label>
                    {isEditing ? (
                      <Input
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        placeholder="Last Name"
                      />
                    ) : (
                      <p className="text-foreground font-medium">{userData.lastName}</p>
                    )}
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground mb-2 block">Email</label>
                    {isEditing ? (
                      <Input
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="Email"
                      />
                    ) : (
                      <p className="text-foreground font-medium">{userData.email}</p>
                    )}
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground mb-2 block">Phone</label>
                    {isEditing ? (
                      <Input
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="Phone"
                      />
                    ) : (
                      <p className="text-foreground font-medium">{userData.phone}</p>
                    )}
                  </div>
                </div>

                <div className="border-t border-border pt-6">
                  <h3 className="font-semibold text-foreground mb-4">Shipping Address</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="md:col-span-2">
                      <label className="text-sm font-medium text-muted-foreground mb-2 block">Street Address</label>
                      {isEditing ? (
                        <Input
                          name="address"
                          value={formData.address}
                          onChange={handleInputChange}
                          placeholder="Street Address"
                        />
                      ) : (
                        <p className="text-foreground font-medium">{userData.address}</p>
                      )}
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground mb-2 block">City</label>
                      {isEditing ? (
                        <Input name="city" value={formData.city} onChange={handleInputChange} placeholder="City" />
                      ) : (
                        <p className="text-foreground font-medium">{userData.city}</p>
                      )}
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground mb-2 block">State</label>
                      {isEditing ? (
                        <Input name="state" value={formData.state} onChange={handleInputChange} placeholder="State" />
                      ) : (
                        <p className="text-foreground font-medium">{userData.state}</p>
                      )}
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground mb-2 block">ZIP Code</label>
                      {isEditing ? (
                        <Input
                          name="zipCode"
                          value={formData.zipCode}
                          onChange={handleInputChange}
                          placeholder="ZIP Code"
                        />
                      ) : (
                        <p className="text-foreground font-medium">{userData.zipCode}</p>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Orders Tab */}
          <TabsContent value="orders">
            <div className="space-y-4">
              {ORDERS.length > 0 ? (
                ORDERS.map((order) => (
                  <Card key={order.id}>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle className="text-lg">{order.id}</CardTitle>
                          <p className="text-sm text-muted-foreground">Ordered on {order.date}</p>
                        </div>
                        <div className="text-right">
                          <p className={`text-sm font-semibold px-3 py-1 rounded-full ${getStatusColor(order.status)}`}>
                            {order.status}
                          </p>
                          <p className="text-lg font-bold text-foreground mt-2">${order.total.toFixed(2)}</p>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {order.items.map((item, index) => (
                          <div key={index} className="flex justify-between text-sm">
                            <span className="text-foreground">
                              {item.title} x {item.quantity}
                            </span>
                            <span className="text-muted-foreground">${(item.price * item.quantity).toFixed(2)}</span>
                          </div>
                        ))}
                      </div>
                      <Button variant="outline" className="mt-4 w-full bg-transparent">
                        View Details
                      </Button>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <Card>
                  <CardContent className="pt-6 text-center">
                    <p className="text-muted-foreground">No orders yet. Start shopping!</p>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings">
            <Card>
              <CardHeader>
                <CardTitle>Account Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Email Preferences</h3>
                  <div className="space-y-3">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" defaultChecked className="w-4 h-4" />
                      <span className="text-foreground">Receive promotional emails</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" defaultChecked className="w-4 h-4" />
                      <span className="text-foreground">Receive order updates</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" className="w-4 h-4" />
                      <span className="text-foreground">Receive new book recommendations</span>
                    </label>
                  </div>
                </div>

                <div className="border-t border-border pt-6">
                  <h3 className="font-semibold text-foreground mb-4">Security</h3>
                  <Button variant="outline" className="bg-transparent">
                    Change Password
                  </Button>
                </div>

                <div className="border-t border-border pt-6">
                  <h3 className="font-semibold text-foreground mb-4">Danger Zone</h3>
                  <Button variant="destructive">Delete Account</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  )
}
