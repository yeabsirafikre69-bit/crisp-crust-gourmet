import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { SelectedCustomization } from '../types';
import { X, Plus, Minus, Check, Flame, SlidersHorizontal, Sparkles } from 'lucide-react';

export const CustomizerModal: React.FC = () => {
  const { customizingItem, setCustomizingItem, addToCart } = useApp();
  const [quantity, setQuantity] = useState(1);
  const [selectedOptionsMap, setSelectedOptionsMap] = useState<Record<string, string[]>>({});
  const [specialInstructions, setSpecialInstructions] = useState('');

  // Reset or initialize default options when item opens
  useEffect(() => {
    if (customizingItem && customizingItem.customizationGroups) {
      const initialMap: Record<string, string[]> = {};
      customizingItem.customizationGroups.forEach((group) => {
        if (group.required && group.options.length > 0) {
          initialMap[group.id] = [group.options[0].id];
        } else {
          initialMap[group.id] = [];
        }
      });
      setSelectedOptionsMap(initialMap);
      setQuantity(1);
      setSpecialInstructions('');
    }
  }, [customizingItem]);

  if (!customizingItem) return null;

  const handleToggleOption = (groupId: string, optionId: string, required: boolean, maxSelect?: number) => {
    setSelectedOptionsMap((prev) => {
      const current = prev[groupId] || [];

      if (required) {
        // Single selection for required choices like size or bun
        return { ...prev, [groupId]: [optionId] };
      } else {
        // Multi selection for extra toppings or add-ons
        if (current.includes(optionId)) {
          return { ...prev, [groupId]: current.filter((id) => id !== optionId) };
        } else {
          if (maxSelect && current.length >= maxSelect) {
            return prev;
          }
          return { ...prev, [groupId]: [...current, optionId] };
        }
      }
    });
  };

  // Calculate calculated extra cost
  let extraTotal = 0;
  const structuredSelections: SelectedCustomization[] = [];

  if (customizingItem.customizationGroups) {
    customizingItem.customizationGroups.forEach((group) => {
      const selectedIds = selectedOptionsMap[group.id] || [];
      const selectedNames: string[] = [];
      let groupExtraCost = 0;

      selectedIds.forEach((id) => {
        const optionObj = group.options.find((o) => o.id === id);
        if (optionObj) {
          selectedNames.push(optionObj.name);
          groupExtraCost += optionObj.price;
        }
      });

      if (selectedIds.length > 0) {
        extraTotal += groupExtraCost;
        structuredSelections.push({
          groupId: group.id,
          groupTitle: group.title,
          selectedOptionIds: selectedIds,
          selectedOptionNames: selectedNames,
          extraCost: groupExtraCost
        });
      }
    });
  }

  const unitPrice = customizingItem.price + extraTotal;
  const totalPrice = Number((unitPrice * quantity).toFixed(2));

  const handleAddToCart = () => {
    addToCart(customizingItem, quantity, structuredSelections, specialInstructions);
    setCustomizingItem(null);
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-stone-900 border border-stone-800 rounded-3xl max-w-xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden my-auto">
        
        {/* HEADER */}
        <div className="relative aspect-[16/9] overflow-hidden bg-stone-950 shrink-0">
          <img
            src={customizingItem.image}
            alt={customizingItem.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-stone-900/40 to-transparent" />

          <button
            onClick={() => setCustomizingItem(null)}
            className="absolute top-4 right-4 p-2.5 rounded-full bg-stone-900/90 text-stone-300 hover:text-white border border-stone-800 backdrop-blur-md transition-all shadow-lg"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 left-4 right-4">
            <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest bg-amber-500/20 border border-amber-500/30 px-2.5 py-0.5 rounded-full">
              Customize Your Order
            </span>
            <h2 className="text-2xl font-black font-serif text-white mt-1">{customizingItem.name}</h2>
            <p className="text-xs text-stone-300 mt-1 line-clamp-2">{customizingItem.description}</p>
          </div>
        </div>

        {/* CUSTOMIZATION OPTIONS SCROLLABLE BODY */}
        <div className="p-5 overflow-y-auto space-y-6 flex-1 text-stone-200">
          
          {customizingItem.customizationGroups?.map((group) => {
            const selectedIds = selectedOptionsMap[group.id] || [];

            return (
              <div key={group.id} className="space-y-3">
                <div className="flex items-center justify-between border-b border-stone-800 pb-2">
                  <h4 className="font-bold text-sm text-white flex items-center gap-1.5">
                    <SlidersHorizontal className="w-4 h-4 text-amber-500" />
                    {group.title}
                  </h4>
                  <span className="text-[10px] font-semibold text-stone-400">
                    {group.required ? 'Required (Select 1)' : 'Optional Add-ons'}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {group.options.map((option) => {
                    const isSelected = selectedIds.includes(option.id);

                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => handleToggleOption(group.id, option.id, group.required, group.maxSelect)}
                        className={`p-3 rounded-xl border text-left flex items-center justify-between gap-2 transition-all ${
                          isSelected
                            ? 'bg-amber-500/10 border-amber-500 text-white shadow-md'
                            : 'bg-stone-950 border-stone-800 text-stone-300 hover:border-stone-700'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <div
                            className={`w-4 h-4 rounded-md border flex items-center justify-center shrink-0 ${
                              isSelected ? 'bg-amber-500 border-amber-500 text-stone-950' : 'border-stone-700'
                            }`}
                          >
                            {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                          </div>
                          <span className="text-xs font-medium">{option.name}</span>
                        </div>

                        {option.price !== 0 && (
                          <span className="text-xs font-bold text-amber-400 shrink-0">
                            {option.price > 0 ? `+${option.price.toFixed(0)} ETB` : `-${Math.abs(option.price).toFixed(0)} ETB`}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}

          {/* SPECIAL INSTRUCTIONS */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-stone-300">Special Kitchen Notes</label>
            <textarea
              rows={2}
              value={specialInstructions}
              onChange={(e) => setSpecialInstructions(e.target.value)}
              placeholder="e.g. Extra crisp crust, sauce on side, no onions..."
              className="w-full bg-stone-950 border border-stone-800 rounded-xl p-3 text-xs text-stone-100 placeholder-stone-600 focus:outline-none focus:border-amber-500"
            />
          </div>

        </div>

        {/* FOOTER ACTION BAR */}
        <div className="p-4 bg-stone-950 border-t border-stone-800 flex items-center justify-between gap-4 shrink-0">
          
          {/* Quantity selector */}
          <div className="flex items-center bg-stone-900 rounded-xl border border-stone-800 p-1">
            <button
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="p-2 text-stone-400 hover:text-white rounded-lg transition-colors"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="px-3 font-bold text-sm text-white">{quantity}</span>
            <button
              onClick={() => setQuantity((q) => q + 1)}
              className="p-2 text-stone-400 hover:text-white rounded-lg transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          {/* Add button */}
          <button
            onClick={handleAddToCart}
            className="flex-1 bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 hover:from-amber-400 hover:to-orange-400 text-stone-950 font-black py-3 px-6 rounded-xl shadow-lg shadow-orange-950/40 flex items-center justify-between transition-all transform active:scale-95"
          >
            <span className="uppercase text-xs tracking-wider">Add To Order</span>
            <span className="font-serif text-base">{totalPrice.toFixed(0)} ETB</span>
          </button>

        </div>

      </div>
    </div>
  );
};
