class ChangePayerNameNullableInExpenses < ActiveRecord::Migration[7.0]
  def change
    change_column_null :expenses, :payer_name, true
  end
end
